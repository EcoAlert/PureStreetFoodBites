const form = document.getElementById("review-form");
const vendorSelect = document.getElementById("vendor");
const commentInput = document.getElementById("comment");
const message = document.getElementById("message");
const starButtons = document.querySelectorAll(".star");
let rating = 0;

function showMessage(text) {
  message.innerHTML = text;
  message.classList.remove("hidden");
}

// Fill the vendor list
async function showVendorOptions() {
  const vendors = await getVendors();
  vendors.forEach((vendor) => {
    vendorSelect.innerHTML += `<option value="${vendor.slug}">${vendor.name}</option>`;
  });
  // Coming from a vendor page: that vendor is already selected
  vendorSelect.value = new URLSearchParams(location.search).get("vendor") || "";
}

// Color the stars up to the selected one
function setRating(number) {
  rating = number;
  starButtons.forEach((button, i) => {
    button.textContent = i < rating ? "★" : "☆";
    button.setAttribute("aria-pressed", i + 1 === rating);
  });
}

starButtons.forEach((button, i) => {
  button.addEventListener("click", () => setRating(i + 1));
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const comment = commentInput.value.trim();

  if (!vendorSelect.value) {
    showMessage("Please select a vendor.");
    return;
  }
  if (rating === 0) {
    showMessage("Please choose a star rating.");
    return;
  }
  if (comment.length < 10) {
    showMessage("Please write at least 10 characters.");
    return;
  }

  try {
    await addReview(vendorSelect.value, rating, comment);
    form.reset();
    setRating(0);
    showMessage('Thank you! Your review is pending until an admin approves it. <a class="link" href="profile.html">See my reviews</a>');
  } catch (error) {
    showMessage(safeText(error.message));
  }
});

showVendorOptions();
