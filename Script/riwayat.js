// Load history dari localStorage
function loadAndDisplayHistory() {
  try {
    const historyList = document.getElementById("historyList");
    const saved = localStorage.getItem("conversionHistory");

    if (!saved) {
      historyList.innerHTML =
        '<div class="empty-history"><div class="empty-icon">📭</div><p>Belum ada riwayat konversi</p></div>';
      return;
    }

    const history = JSON.parse(saved);

    if (history.length === 0) {
      historyList.innerHTML =
        '<div class="empty-history"><div class="empty-icon">📭</div><p>Belum ada riwayat konversi</p></div>';
      return;
    }

    historyList.innerHTML = history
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
    console.error("Error loading history:", error);
    document.getElementById("historyList").innerHTML =
      '<div class="empty-history"><p>Error loading history</p></div>';
  }
}

// Clear history
function clearHistory() {
  if (confirm("Hapus semua riwayat konversi?")) {
    localStorage.removeItem("conversionHistory");
    loadAndDisplayHistory();
  }
}

// Setup event listeners
document.addEventListener("DOMContentLoaded", function () {
  loadAndDisplayHistory();
  document
    .getElementById("clearHistory")
    .addEventListener("click", clearHistory);
});

// Refresh history setiap kali tab/window mendapat fokus kembali
window.addEventListener("focus", loadAndDisplayHistory);

// Fungsi untuk toggle tema
function toggleTheme() {
  const currentTheme = document.body.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  document.body.setAttribute("data-theme", newTheme);

  const themeIcon = document.querySelector(".theme-icon");

  if (newTheme === "dark") {
    themeIcon.textContent = "☀";
  } else {
    themeIcon.textContent = "🌙";
  }

  // Simpan preferensi tema di localStorage
  localStorage.setItem("theme", newTheme);
}

// Load tema yang disimpan
function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.body.setAttribute("data-theme", savedTheme);

  const themeIcon = document.querySelector(".theme-icon");

  if (savedTheme === "dark") {
    themeIcon.textContent = "☀";
  } else {
    themeIcon.textContent = "🌙";
  }
}

// Event listener untuk tombol toggle
document.getElementById("themeToggle").addEventListener("click", toggleTheme);

// Load tema saat halaman dimuat
loadTheme();
