async function showReviews() {
  const reviews = await getReviews();
  const vendors = await getVendors();

  function publicReviewCard(review) {
    const vendor = vendors.find((v) => v.slug === review.vendorSlug);
    return `
      <div class="box">
        <a class="link mb-3" href="vendor.html?slug=${vendor.slug}">${vendor.name}</a>
        ${reviewCard(review)}
      </div>`;
  }

  document.getElementById("count").textContent = reviews.length + (reviews.length === 1 ? " review" : " reviews");
  showCards("reviews", reviews, publicReviewCard, "No reviews yet. Be the first to write one.");
}

showReviews();
