const navItems = document.querySelectorAll(".nav-item[data-view]");
const analyzeButton = document.querySelector("#analyzeButton");
const toast = document.querySelector("#toast");

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((navItem) => navItem.classList.remove("active"));
    item.classList.add("active");
  });
});

analyzeButton.addEventListener("click", () => {
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
});
