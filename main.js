const searchInput = document.getElementById("search");
const cards = document.querySelectorAll(".course-card");

searchInput.addEventListener("keyup", () => {
  let filter = searchInput.value.toLowerCase();

  cards.forEach((card) => {
    let title = card.querySelector(".course-title").innerText.toLowerCase();

    if (title.includes(filter)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

const menuToggle = document.querySelector("#mobile-menu");
const navList = document.querySelector(".nav-list");

menuToggle.addEventListener("click", () => {
  navList.classList.toggle("active");

  const icon = menuToggle.querySelector("i");
  if (navList.classList.contains("active")) {
    icon.classList.replace("fa-bars", "fa-times");
  } else {
    icon.classList.replace("fa-times", "fa-bars");
  }
});

document.querySelectorAll(".nav-list a").forEach((link) => {
  link.addEventListener("click", () => {
    navList.classList.remove("active");
    menuToggle.querySelector("i").classList.replace("fa-times", "fa-bars");
  });
});
