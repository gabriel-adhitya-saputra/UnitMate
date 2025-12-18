// Fungsi untuk toggle tema
// Theme support (light/dark)
(function(){
  const KEY = 'theme';
  const btn = () => document.querySelector('#themeToggle');
  function apply(theme){
    document.body.setAttribute('data-theme', theme);
    const b = btn();
    if (b) b.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀' : '🌙';
  }
  function load(){ apply(localStorage.getItem(KEY) || 'light'); }
  function toggle(){
    const cur = document.body.getAttribute('data-theme') || 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    localStorage.setItem(KEY, next);
    apply(next);
  }
  document.addEventListener('DOMContentLoaded', () => {
    load();
    const t = btn();
    if (t) t.addEventListener('click', toggle);
  });
})();

// Load tema yang disimpan
function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.body.setAttribute("data-theme", savedTheme);

  const themeIcon = document.querySelector(".theme-icon");
  const themeText = document.querySelector(".theme-text");

  if (savedTheme === "dark") {
    themeIcon.textContent = "☀";
    themeText.textContent = "Mode Terang";
  } else {
    themeIcon.textContent = "🌙";
    themeText.textContent = "Mode Gelap";
  }
}

// Event listener untuk tombol toggle
document.getElementById("themeToggle").addEventListener("click", toggleTheme);

// Load tema saat halaman dimuat
loadTheme();

// Tambahkan event listener untuk card kategori
document.querySelectorAll(".unit-card").forEach((card) => {
  card.addEventListener("click", function () {
    // Arahkan ke halaman konversi dengan kategori yang sesuai
    const categoryName = this.querySelector(".unit-name").textContent;
    alert(`Membuka konverter: ${categoryName}`);
    // window.location.href = `converter.html?category=${categoryName.toLowerCase()}`;
  });
});

