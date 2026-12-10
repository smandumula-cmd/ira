const productsSection = document.querySelector("#products");
const showProductsButton = document.querySelector("#show-products");
const filters = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".product-card");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

showProductsButton.addEventListener("click", () => {
  window.location.href = "products.html";
});

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");

    const category = filter.dataset.filter;
    productCards.forEach((card) => {
      card.classList.toggle(
        "hidden",
        category !== "all" && card.dataset.category !== category
      );
    });
  });
});

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});
