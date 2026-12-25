async function showHome() {
  showCards("dishes", await getDishes(), dishCard);
  showCards("vendors", await getVendors(), vendorCard);
  showCards("areas", await getAreas(), areaCard);
}

document.getElementById("search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  location.href = "search.html?q=" + encodeURIComponent(document.getElementById("search").value);
});

showHome();
