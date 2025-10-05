document.getElementById("toggleMenu").addEventListener("click", function(e) {
  e.preventDefault();
  document.getElementById("overlay").classList.toggle("active");
});