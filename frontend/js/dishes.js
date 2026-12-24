const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter");
let category = "All";

async function showDishes() {
  const allDishes = await getDishes();
  const text = searchInput.value.toLowerCase().trim();

  const result = allDishes.filter((dish) => {
    const matchCategory = category === "All" || dish.category === category;
    const matchText = (dish.name + " " + dish.description).toLowerCase().includes(text);
    return matchCategory && matchText;
  });

  document.getElementById("count").textContent = result.length + (result.length === 1 ? " dish" : " dishes");
  showCards("dishes", result, dishCard);
}

searchInput.addEventListener("input", showDishes);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    category = button.dataset.category;
    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    showDishes();
  });
});

showDishes();
