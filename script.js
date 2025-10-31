// Ambil tombol
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Saat scroll lebih dari 500px, tampilkan tombol
window.onscroll = function() {
  if (document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
};

// Saat tombol diklik, kembali ke atas
scrollTopBtn.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
