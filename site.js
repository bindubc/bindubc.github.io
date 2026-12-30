var root = document.documentElement;
var toggle = document.querySelector(".theme-toggle");
var label = toggle.querySelector(".theme-label");
function syncLabel() { label.textContent = root.dataset.theme === "dark" ? "Light" : "Dark"; }
syncLabel();
toggle.addEventListener("click", function () {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
  syncLabel();
});

var dropdown = document.querySelector(".dropdown");
if (dropdown) {
  document.addEventListener("click", function (e) {
    if (dropdown.open && !dropdown.contains(e.target)) dropdown.open = false;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") dropdown.open = false;
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
