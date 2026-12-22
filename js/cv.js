document.addEventListener("DOMContentLoaded", () => {
  const printBtn = document.getElementById("printCvBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  const months = [
    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
  ];
  const now = new Date();
  const updatedEl = document.getElementById("cvUpdated");
  if (updatedEl) {
    updatedEl.textContent = `Son Güncelleme: ${months[now.getMonth()]} ${now.getFullYear()}`;
  }
});
