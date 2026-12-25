const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter");
let hygiene = "All";

async function showVendors() {
  const allVendors = await getVendors();
  const text = searchInput.value.toLowerCase().trim();

  const result = allVendors.filter((vendor) => {
    const matchHygiene = hygiene === "All" || vendor.hygiene === hygiene;
    const matchText = (vendor.name + " " + vendor.location + " " + vendor.specialty).toLowerCase().includes(text);
    return matchHygiene && matchText;
  });

  document.getElementById("count").textContent = result.length + (result.length === 1 ? " vendor" : " vendors");
  showCards("vendors", result, vendorCard, "No vendors found. Try another name or filter.");
}

searchInput.addEventListener("input", showVendors);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    hygiene = button.dataset.hygiene;
    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    showVendors();
  });
});

showVendors();
