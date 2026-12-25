const nameInput = document.getElementById("name");

async function showProfile() {
  const user = await getCurrentUser();
  if (!user) return; // common.js opens the login page

  document.getElementById("title").textContent = "Hi, " + user.name;
  document.getElementById("email").textContent = user.email;
  nameInput.value = user.name;

  const reviews = await getMyReviews();
  const vendors = await getVendors();

  const statusColors = { Approved: "badge-good", Pending: "badge-fair", Rejected: "badge-poor" };

  function myReviewCard(review) {
    const vendor = vendors.find((v) => v.slug === review.vendorSlug);
    return `
      <div>
        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
          <a class="link" href="vendor.html?slug=${vendor.slug}">${vendor.name}</a>
          <span class="badge ${statusColors[review.status]}">${review.status}</span>
        </div>
        ${reviewCard(review)}
      </div>`;
  }

  document.getElementById("review-count").textContent = reviews.length;
  showCards("my-reviews", reviews, myReviewCard, "You have not written any reviews yet.");
}

document.getElementById("profile-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const message = document.getElementById("message");
  message.classList.remove("hidden");

  if (name === "") {
    message.textContent = "Please enter your name.";
    return;
  }

  try {
    await updateName(name);
    message.textContent = "Your name is updated.";
    document.getElementById("title").textContent = "Hi, " + name;
    showNavbar();
  } catch (error) {
    message.textContent = error.message;
  }
});

showProfile();
