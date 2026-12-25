async function showResults() {
  const search = (new URLSearchParams(location.search).get("q") || "").trim();
  const text = search.toLowerCase();

  const dishes = (await getDishes()).filter((dish) =>
    (dish.name + " " + dish.category + " " + dish.description).toLowerCase().includes(text));

  const vendors = (await getVendors()).filter((vendor) =>
    (vendor.name + " " + vendor.location + " " + vendor.specialty).toLowerCase().includes(text));

  const areas = (await getAreas()).filter((area) =>
    (area.name + " " + area.location + " " + area.description + " " + area.popularDishes.join(" ")).toLowerCase().includes(text));

  const total = dishes.length + vendors.length + areas.length;
  document.getElementById("count").textContent = `${total} ${total === 1 ? "result" : "results"} for “${search}”.`;

  // Show only the groups that have results
  if (dishes.length > 0) {
    document.getElementById("dish-group").classList.remove("hidden");
    showCards("dishes", dishes, dishCard);
  }
  if (vendors.length > 0) {
    document.getElementById("vendor-group").classList.remove("hidden");
    showCards("vendors", vendors, vendorCard);
  }
  if (areas.length > 0) {
    document.getElementById("area-group").classList.remove("hidden");
    showCards("areas", areas, areaCard);
  }
  if (total === 0) {
    document.getElementById("no-results").classList.remove("hidden");
  }
}

showResults();
