// Toggle class active
const navbarNav = document.querySelector(".navbar-nav1");
// ketika menu minuman di klik
document.querySelector("#menu-minuman").onclick = () => {
  navbarNav.classList.toggle("active");
};

// klik di luar sidebar untuk menghilangkan nav
const minuman = document.querySelector("#menu-minuman");

document.addEventListener("click", function (e) {
  if (!minuman.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
