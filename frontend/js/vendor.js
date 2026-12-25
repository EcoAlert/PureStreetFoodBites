async function showVendor() {
  const slug = new URLSearchParams(location.search).get("slug");
  const vendor = await getVendor(slug);

  if (!vendor) {
    document.getElementById("details").innerHTML = '<p class="message">Vendor not found.</p>';
    return;
  }

  document.title = vendor.name + " | " + SITE_NAME;
  document.getElementById("image").src = vendor.image;
  document.getElementById("image").alt = vendor.name;
  document.getElementById("location").textContent = vendor.location;
  document.getElementById("name").textContent = vendor.name;
  document.getElementById("specialty").textContent = vendor.specialty;
  document.getElementById("description").textContent = vendor.description;
  document.getElementById("badge").innerHTML = hygieneBadge(vendor.hygiene);
  document.getElementById("review-link").href = "write-review.html?vendor=" + vendor.slug;

  // Hygiene checklist
  document.getElementById("checklist").innerHTML = hygienePoints.map((point, i) => {
    const met = vendor.checklist[i];
    return `
      <li class="flex items-center gap-3 border-b border-line py-4 last:border-0">
        <span class="${met ? "text-green" : "text-rust"}">${icon(met ? "check" : "cross")}</span>
        <span class="flex-1">${point}</span>
        <b class="text-charcoal">${met ? "Met" : "Not met"}</b>
      </li>`;
  }).join("");

  // Approved reviews of this vendor
  const allReviews = await getReviews();
  const reviews = allReviews.filter((review) => review.vendorSlug === vendor.slug);
  document.getElementById("review-count").textContent = reviews.length;
  showCards("reviews", reviews, reviewCard, "No reviews yet. Be the first to write one.");
}

showVendor();
