
function openMenu(menuId) {
  document.querySelectorAll(".menu").forEach(menu => menu.classList.remove("active"));
  document.getElementById(menuId).classList.add("active");
}

function goBack() {
  openMenu('mainMenu');
}

document.getElementById("themeSelector").addEventListener("change", function() {
  const theme = this.value;
  document.body.classList.remove("white-theme", "black-theme");
  if (theme === "white") document.body.classList.add("white-theme");
  else if (theme === "black") document.body.classList.add("black-theme");
});
