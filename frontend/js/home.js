async function showHome() {
  showCards("dishes", await getDishes(), dishCard);
  showCards("vendors", await getVendors(), vendorCard);
  showCards("areas", await getAreas(), areaCard);
}

document.getElementById("search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  // Member 2: when search.html is ready, use this line instead of the alert
  // location.href = "search.html?q=" + encodeURIComponent(document.getElementById("search").value);
  alert("The search page is coming soon.");
});

showHome();
