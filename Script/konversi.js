const units = {
  length: {
    m: { name: "Meter", factor: 1 },
    km: { name: "Kilometer", factor: 0.001 },
    cm: { name: "Centimeter", factor: 100 },
    mm: { name: "Milimeter", factor: 1000 },
    mile: { name: "Mile", factor: 0.000621371 },
    yard: { name: "Yard", factor: 1.09361 },
    feet: { name: "Feet", factor: 3.28084 },
    inch: { name: "Inch", factor: 39.3701 },
  },
  weight: {
    kg: { name: "Kilogram", factor: 1 },
    g: { name: "Gram", factor: 1000 },
    mg: { name: "Miligram", factor: 1000000 },
    ton: { name: "Ton", factor: 0.001 },
    lb: { name: "Pound", factor: 2.20462 },
    oz: { name: "Ounce", factor: 35.274 },
  },
  temperature: {
    celsius: { name: "Celsius (°C)" },
    fahrenheit: { name: "Fahrenheit (°F)" },
    kelvin: { name: "Kelvin (K)" },
  },
  time: {
    s: { name: "Detik", factor: 1 },
    min: { name: "Menit", factor: 1 / 60 },
    h: { name: "Jam", factor: 1 / 3600 },
    day: { name: "Hari", factor: 1 / 86400 },
    week: { name: "Minggu", factor: 1 / 604800 },
    month: { name: "Bulan", factor: 1 / 2592000 },
    year: { name: "Tahun", factor: 1 / 31536000 },
  },
  area: {
    m2: { name: "Meter²", factor: 1 },
    km2: { name: "Kilometer²", factor: 0.000001 },
    cm2: { name: "Centimeter²", factor: 10000 },
    ha: { name: "Hektar", factor: 0.0001 },
    acre: { name: "Acre", factor: 0.000247105 },
  },
  // Data digital
  data: {
    bit: { name: "Bit", factor: 1 },
    byte: { name: "Byte", factor: 0.125 },
    kb: { name: "Kilobit", factor: 0.001 },
    kB: { name: "Kilobyte", factor: 0.000125 },
    Mb: { name: "Megabit", factor: 0.000001 },
    MB: { name: "Megabyte", factor: 0.000000125 },
    Gb: { name: "Gigabit", factor: 0.000000001 },
    GB: { name: "Gigabyte", factor: 0.000000000125 },
    Tb: { name: "Terabit", factor: 0.000000000001 },
    TB: { name: "Terabyte", factor: 0.000000000000125 },
  },
  // Mata uang - akan diisi dengan data dari API
  currency: {},
};

// DOM elements
const categorySelect = document.getElementById("category");
const fromUnitSelect = document.getElementById("fromUnit");
const toUnitSelect = document.getElementById("toUnit");
const inputValue = document.getElementById("inputValue");
const outputValue = document.getElementById("outputValue");
const copyBtn = document.getElementById("copyBtn");
const themeToggle = document.getElementById("themeToggle");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");
const fromBar = document.getElementById("fromBar");
const toBar = document.getElementById("toBar");
const fromLabel = document.getElementById("fromLabel");
const toLabel = document.getElementById("toLabel");

// Elemen baru untuk BMI
const standardConversion = document.getElementById("standardConversion");
const bmiCalculator = document.getElementById("bmiCalculator");
const weightInput = document.getElementById("weightInput");
const weightUnit = document.getElementById("weightUnit");
const heightInput = document.getElementById("heightInput");
const heightUnit = document.getElementById("heightUnit");
const bmiValue = document.getElementById("bmiValue");
const bmiCategory = document.getElementById("bmiCategory");
const bmiInfo = document.getElementById("bmiInfo");

// Elemen untuk mata uang
const currencyInfo = document.getElementById("currencyInfo");
const lastUpdated = document.getElementById("lastUpdated");

// History storage
let history = [];

// Exchange rates storage
let exchangeRates = {};
let lastCurrencyUpdate = null;

// Initialize
function init() {
  loadTheme();
  loadHistory();
  updateUnitOptions();
  convert();

  // Load currency data
  loadCurrencyData();

  // Event listeners
  categorySelect.addEventListener("change", updateUnitOptions);
  fromUnitSelect.addEventListener("change", convert);
  toUnitSelect.addEventListener("change", convert);
  inputValue.addEventListener("input", convert);
  copyBtn.addEventListener("click", copyResult);
  themeToggle.addEventListener("click", toggleTheme);
  clearHistoryBtn.addEventListener("click", clearHistory);

  // Swap button
  document.querySelector(".swap-btn").addEventListener("click", swapUnits);

  // Event listeners untuk BMI
  weightInput.addEventListener("input", calculateBMI);
  weightUnit.addEventListener("change", calculateBMI);
  heightInput.addEventListener("input", calculateBMI);
  heightUnit.addEventListener("change", calculateBMI);

  // Hitung BMI saat pertama kali load
  calculateBMI();
}

// Load currency data from API
async function loadCurrencyData() {
  try {
    // Untuk demo, kita akan menggunakan data statis karena API memerlukan kunci API
    // Dalam implementasi nyata, Anda akan menggunakan API seperti exchangerate-api.com

    // Data kurs contoh (IDR sebagai base)
    const sampleRates = {
      USD: 0.000064,
      EUR: 0.000059,
      GBP: 0.00005,
      JPY: 0.0096,
      IDR: 1,
      SGD: 0.000087,
      MYR: 0.0003,
      CNY: 0.00046,
      AUD: 0.000097,
      CAD: 0.000087,
    };

    // Simpan data kurs
    exchangeRates = sampleRates;
    lastCurrencyUpdate = new Date().toLocaleString("id-ID");

    // Update unit options untuk mata uang
    updateCurrencyUnits();

    // Update info mata uang
    lastUpdated.textContent = lastCurrencyUpdate;
  } catch (error) {
    console.error("Error loading currency data:", error);
    // Fallback data jika API gagal
    exchangeRates = {
      USD: 0.000064,
      EUR: 0.000059,
      GBP: 0.00005,
      JPY: 0.0096,
      IDR: 1,
    };
    lastCurrencyUpdate = new Date().toLocaleString("id-ID");
    updateCurrencyUnits();
    lastUpdated.textContent = lastCurrencyUpdate + " (Data Contoh)";
  }
}

// Update currency units
function updateCurrencyUnits() {
  units.currency = {};

  Object.keys(exchangeRates).forEach((currency) => {
    units.currency[currency] = {
      name: currency,
      factor: exchangeRates[currency],
    };
  });

  // Refresh unit options jika kategori saat ini adalah currency
  if (categorySelect.value === "currency") {
    updateUnitOptions();
  }
}

// Swap units
function swapUnits() {
  if (categorySelect.value === "bmi") return;

  const tempUnit = fromUnitSelect.value;
  fromUnitSelect.value = toUnitSelect.value;
  toUnitSelect.value = tempUnit;

  const tempValue = inputValue.value;
  inputValue.value = outputValue.value;

  convert();
}

// Update unit options based on category
function updateUnitOptions() {
  const category = categorySelect.value;
  const unitOptions = units[category];

  // Tampilkan atau sembunyikan konverter BMI
  if (category === "bmi") {
    standardConversion.style.display = "none";
    bmiCalculator.style.display = "grid";
    currencyInfo.style.display = "none";
    calculateBMI();
  } else {
    standardConversion.style.display = "grid";
    bmiCalculator.style.display = "none";

    // Tampilkan info mata uang jika kategori adalah currency
    if (category === "currency") {
      currencyInfo.style.display = "block";
    } else {
      currencyInfo.style.display = "none";
    }

    fromUnitSelect.innerHTML = "";
    toUnitSelect.innerHTML = "";

    Object.keys(unitOptions).forEach((key, index) => {
      const option1 = document.createElement("option");
      option1.value = key;
      option1.textContent = unitOptions[key].name;
      fromUnitSelect.appendChild(option1);

      const option2 = document.createElement("option");
      option2.value = key;
      option2.textContent = unitOptions[key].name;
      toUnitSelect.appendChild(option2);

      if (index === 1) toUnitSelect.value = key;
    });

    convert();
  }
}

// Convert units
function convert() {
  try {
    const category = categorySelect.value;

    if (category === "bmi") {
      calculateBMI();
      return;
    }

    const fromUnit = fromUnitSelect.value;
    const toUnit = toUnitSelect.value;
    const value = parseFloat(inputValue.value) || 0;

    let result;

    if (category === "temperature") {
      result = convertTemperature(value, fromUnit, toUnit);
    } else {
      const fromFactor = units[category][fromUnit].factor;
      const toFactor = units[category][toUnit].factor;
      result = (value / fromFactor) * toFactor;
    }

    outputValue.value = result.toFixed(4);
    updateVisualization(value, result, fromUnit, toUnit);
    addToHistory(value, fromUnit, result, toUnit, category);
  } catch (error) {
    console.error("Conversion error:", error);
    outputValue.value = "Error";
  }
}

// Calculate BMI
function calculateBMI() {
  try {
    const weight = parseFloat(weightInput.value) || 0;
    const height = parseFloat(heightInput.value) || 0;

    if (weight <= 0 || height <= 0) {
      bmiValue.textContent = "-";
      bmiCategory.textContent = "-";
      bmiCategory.className = "bmi-category";
      bmiInfo.textContent = "Masukkan berat dan tinggi badan";
      return;
    }

    // Konversi ke satuan standar (kg dan m)
    let weightInKg = weight;
    if (weightUnit.value === "lb") {
      weightInKg = weight * 0.453592;
    }

    let heightInM = height;
    if (heightUnit.value === "cm") {
      heightInM = height / 100;
    } else if (heightUnit.value === "ft") {
      heightInM = height * 0.3048;
    } else if (heightUnit.value === "in") {
      heightInM = height * 0.0254;
    }

    // Hitung BMI
    const bmi = weightInKg / (heightInM * heightInM);

    // Tampilkan hasil
    bmiValue.textContent = bmi.toFixed(1);

    // Tentukan kategori BMI
    let category, info, categoryClass;

    if (bmi < 18.5) {
      category = "Kurus";
      info = "Berat badan kurang dari normal";
      categoryClass = "bmi-underweight";
    } else if (bmi < 25) {
      category = "Normal";
      info = "Berat badan ideal";
      categoryClass = "bmi-normal";
    } else if (bmi < 30) {
      category = "Gemuk";
      info = "Berat badan berlebih";
      categoryClass = "bmi-overweight";
    } else {
      category = "Obesitas";
      info = "Berat badan sangat berlebih";
      categoryClass = "bmi-obese";
    }

    bmiCategory.textContent = category;
    bmiCategory.className = "bmi-category " + categoryClass;
    bmiInfo.textContent = info;

    // Tambahkan ke riwayat
    addToHistory(
      `${weight} ${weightUnit.options[weightUnit.selectedIndex].text}`,
      `${height} ${heightUnit.options[heightUnit.selectedIndex].text}`,
      bmi.toFixed(1),
      "BMI",
      "BMI"
    );
  } catch (error) {
    console.error("BMI calculation error:", error);
    bmiValue.textContent = "Error";
    bmiCategory.textContent = "Error";
    bmiInfo.textContent = "Terjadi kesalahan dalam perhitungan";
  }
}

// Temperature conversion
function convertTemperature(value, from, to) {
  let celsius;

  if (from === "celsius") celsius = value;
  else if (from === "fahrenheit") celsius = ((value - 32) * 5) / 9;
  else if (from === "kelvin") celsius = value - 273.15;

  if (to === "celsius") return celsius;
  else if (to === "fahrenheit") return (celsius * 9) / 5 + 32;
  else if (to === "kelvin") return celsius + 273.15;
}

// Update visualization - FIXED VERSION
function updateVisualization(fromValue, toValue, fromUnit, toUnit) {
  try {
    const category = categorySelect.value;

    // Handle zero values to avoid division by zero
    const max = Math.max(Math.abs(fromValue), Math.abs(toValue), 100);
    const maxBarHeight = 200;

    const fromHeight = (Math.abs(fromValue) / max) * maxBarHeight;
    const toHeight = (Math.abs(toValue) / max) * maxBarHeight;

    // Update bar heights
    fromBar.style.height = fromHeight + "px";
    toBar.style.height = toHeight + "px";

    // Update labels with safe property access
    const fromUnitName = units[category]?.[fromUnit]?.name || fromUnit;
    const toUnitName = units[category]?.[toUnit]?.name || toUnit;

    fromLabel.textContent = `${fromValue} ${fromUnitName}`;
    toLabel.textContent = `${toValue.toFixed(4)} ${toUnitName}`;
  } catch (error) {
    console.error("Visualization error:", error);
  }
}

// Add to history - IMPROVED VERSION
function addToHistory(fromVal, fromUnit, toVal, toUnit, category) {
  try {
    // Safe unit name retrieval
    const fromUnitName = units[category]?.[fromUnit]?.name || fromUnit;
    const toUnitName = units[category]?.[toUnit]?.name || toUnit;

    const entry = {
      from: `${fromVal} ${fromUnitName}`,
      to: `${toVal} ${toUnitName}`,
      category:
        categorySelect.options[categorySelect.selectedIndex]?.text || category,
      timestamp: new Date().toLocaleString("id-ID"),
    };

    // Initialize history if needed
    if (!Array.isArray(history)) {
      history = [];
    }

    history.unshift(entry);
    if (history.length > 10) {
      history = history.slice(0, 10);
    }

    saveHistory();
    displayHistory();
  } catch (error) {
    console.error("History error:", error);
  }
}

// Display history - Made global so Riwayat.html can access it
function displayHistory() {
  try {
    const targetList = document.getElementById("historyList");
    if (!targetList) return;

    if (history.length === 0) {
      targetList.innerHTML =
        '<div class="empty-history"><div class="empty-icon">📭</div><p>Belum ada riwayat konversi</p></div>';
      return;
    }

    targetList.innerHTML = history
      .map(
        (entry, index) => `
            <div class="history-item" style="animation-delay: ${index * 0.05}s">
              <div class="history-badge">${entry.category}</div>
              <div class="history-content">
                <p class="history-conversion">${
                  entry.from
                } <span class="arrow-small">→</span> ${entry.to}</p>
                <p class="history-time">🕐 ${entry.timestamp}</p>
              </div>
            </div>
          `
      )
      .join("");
  } catch (error) {
    console.error("Display history error:", error);
  }
}

// Expose functions globally for Riwayat.html
window.displayConverterHistory = displayHistory;
window.loadConverterHistory = loadHistory;
window.clearConverterHistory = clearHistory;
window.getConverterHistory = () => history;

// Copy result - IMPROVED VERSION
function copyResult() {
  try {
    let text;

    if (categorySelect.value === "bmi") {
      text = `BMI: ${bmiValue.textContent} (${bmiCategory.textContent})`;
    } else {
      const fromUnitText =
        fromUnitSelect.options[fromUnitSelect.selectedIndex]?.text || "";
      const toUnitText =
        toUnitSelect.options[toUnitSelect.selectedIndex]?.text || "";

      text = `${inputValue.value} ${fromUnitText} = ${outputValue.value} ${toUnitText}`;
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          showCopySuccess();
        })
        .catch(() => {
          useLegacyCopyMethod(text);
        });
    } else {
      useLegacyCopyMethod(text);
    }
  } catch (error) {
    console.error("Copy error:", error);
    showCopyError();
  }
}

// Legacy copy method for older browsers
function useLegacyCopyMethod(text) {
  try {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    const successful = document.execCommand("copy");
    document.body.removeChild(textArea);

    if (successful) {
      showCopySuccess();
    } else {
      throw new Error("Legacy copy failed");
    }
  } catch (error) {
    console.error("Legacy copy failed:", error);
    showCopyError();
  }
}

// Show copy success state
function showCopySuccess() {
  copyBtn.innerHTML = '<span class="btn-icon">✅</span><span>Tersalin!</span>';
  copyBtn.classList.add("success");

  setTimeout(() => {
    copyBtn.innerHTML =
      '<span class="btn-icon">📋</span><span>Salin Hasil</span>';
    copyBtn.classList.remove("success");
  }, 2000);
}

// Show copy error state
function showCopyError() {
  const originalHTML = copyBtn.innerHTML;
  copyBtn.innerHTML = '<span class="btn-icon">❌</span><span>Gagal!</span>';
  copyBtn.classList.add("error");

  setTimeout(() => {
    copyBtn.innerHTML = originalHTML;
    copyBtn.classList.remove("error");
  }, 2000);
}

// Theme toggle
function toggleTheme() {
  const currentTheme = document.body.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  document.body.setAttribute("data-theme", newTheme);
  themeToggle.querySelector(".theme-icon").textContent =
    newTheme === "dark" ? "☀" : "🌙";

  localStorage.setItem("theme", newTheme);
}

function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.body.setAttribute("data-theme", savedTheme);
  themeToggle.querySelector(".theme-icon").textContent =
    savedTheme === "dark" ? "☀" : "🌙";
}

// History storage functions
function saveHistory() {
  try {
    localStorage.setItem("conversionHistory", JSON.stringify(history));
  } catch (error) {
    console.error("Save history error:", error);
  }
}

function loadHistory() {
  try {
    const saved = localStorage.getItem("conversionHistory");
    if (saved) {
      history = JSON.parse(saved);
      displayHistory();
    }
  } catch (error) {
    console.error("Load history error:", error);
    history = [];
  }
}

function clearHistory() {
  if (confirm("Hapus semua riwayat konversi?")) {
    history = [];
    saveHistory();
    displayHistory();
  }
}

// Initialize app
init();
