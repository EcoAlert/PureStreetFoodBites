async function showDish() {
  const slug = new URLSearchParams(location.search).get("slug");
  const dish = await getDish(slug);

  if (!dish) {
    document.getElementById("details").innerHTML = '<p class="message">Dish not found.</p>';
    return;
  }

  document.title = dish.name + " | " + SITE_NAME;
  document.getElementById("image").src = dish.image;
  document.getElementById("image").alt = dish.name;
  document.getElementById("category").textContent = dish.category;
  document.getElementById("name").textContent = dish.name;
  document.getElementById("description").textContent = dish.description;
  document.getElementById("about").textContent = dish.about;
  document.getElementById("ingredients").textContent = dish.ingredients;
  document.getElementById("taste").textContent = dish.taste;
  document.getElementById("hygiene").textContent = dish.hygieneCheck;

  const allVendors = await getVendors();
  showCards("vendors", allVendors.filter((vendor) => vendor.specialty === dish.name), vendorCard);
}

showDish();
