function spotCard(spot) {
  return `
    <div class="rounded-3xl bg-ivory p-6">
      <h3 class="text-xl">${spot.name}</h3>
      <p class="mt-1">${spot.description}</p>
    </div>`;
}

async function showArea() {
  const slug = new URLSearchParams(location.search).get("slug");
  const area = await getArea(slug);

  if (!area) {
    document.getElementById("details").innerHTML = '<p class="message">Area not found.</p>';
    return;
  }

  document.title = area.name + " | " + SITE_NAME;
  document.getElementById("image").src = area.image;
  document.getElementById("image").alt = area.name;
  document.getElementById("location").textContent = area.location;
  document.getElementById("name").textContent = area.name;
  document.getElementById("description").textContent = area.description;
  document.getElementById("plan").textContent = area.planYourVisit;
  document.getElementById("popular").textContent = area.popularDishes.join(" · ");
  showCards("spots", area.foodSpots, spotCard);

  const allVendors = await getVendors();
  showCards("vendors", allVendors.filter((vendor) => vendor.area === area.name), vendorCard);
}

showArea();
