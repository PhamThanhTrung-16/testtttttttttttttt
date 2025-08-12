function toggleMenu() {
    document.getElementById("mainNav").classList.toggle("active");
  }


function toggleMore(id, btn) {
  const content = document.getElementById(id);
  content.classList.toggle("hidden");
  if (btn) {
    btn.textContent = content.classList.contains("hidden") ? "Xem thêm" : "Ẩn bớt";
  }
}