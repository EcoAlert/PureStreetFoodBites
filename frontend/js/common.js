// Shared by every page: icons, navbar, footer, cards and login check.

const SITE_NAME = "PureStreetFoodBites";

// Pages that are not built yet. Remove a page from here when it is ready.
const comingSoon = ["admin.html"];

// Pages that need login
const loginPages = ["dish.html", "area.html", "vendor.html", "write-review.html", "profile.html", "admin.html"];

// The 4 points checked for every vendor
const hygienePoints = [
  "Clean utensils and serving surfaces",
  "Food stored covered",
  "Handwashing or clean serving tools",
  "Food prepared fresh or kept hot"
];

// ---------- Icons ----------
const icons = {
  bowl: '<path d="M3 11h18a9 9 0 0 1-6 8.5H9A9 9 0 0 1 3 11ZM8 21h8M9.5 3c-1.2 1.6 1.2 2.6 0 4.5M14 3c-1.2 1.6 1.2 2.6 0 4.5"/>',
  shield: '<path d="M12 3l7 2.5V11c0 4.8-2.9 8-7 10-4.1-2-7-5.2-7-10V5.5L12 3ZM9 11.8l2.2 2.2L15.2 10"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M5 21v-1a7 7 0 0 1 14 0v1"/>',
  right: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  left: '<path d="M20 12H4M10 6l-6 6 6 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>',
  pin: '<path d="M12 21s7-5.5 7-11a7 7 0 0 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  fork: '<path d="M5 3v5a2.5 2.5 0 0 0 5 0V3M7.5 3v18M18 21V3c-2.5 1-4 4-4 8.5h4"/>',
  check: '<path d="M5 12l5 5L19 7"/>',
  cross: '<path d="M6 6l12 12M18 6L6 18"/>',
  leaf: '<path d="M4 20C6 15 9 12 14 10M6 17C3 9 10 4 20 4c0 10-5 17-13 14"/>',
  chat: '<path d="M4 5h16v12H9l-5 4V5ZM8 9h8M8 13h5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
};

function icon(name, size = 20) {
  return `<svg class="shrink-0" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

// Fills every <span data-icon="..."> in the HTML
document.querySelectorAll("[data-icon]").forEach((span) => {
  span.innerHTML = icon(span.dataset.icon, span.dataset.size);
});

// Makes text typed by users safe to show on the page
function safeText(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ---------- Navbar ----------
const page = location.pathname.split("/").pop() || "index.html";

function navLink(text, link, otherPage) {
  const active = page === link || page === otherPage ? "active" : "";
  return `<a class="nav-link ${active}" href="${link}">${text}</a>`;
}

const navLinks =
  navLink("Home", "index.html") +
  navLink("Dishes", "dishes.html", "dish.html") +
  navLink("Area Guides", "areas.html", "area.html") +
  navLink("Vendors", "vendors.html", "vendor.html") +
  navLink("Hygiene Tips", "hygiene-tips.html");

const logo = `
  <a class="flex items-center gap-3" href="index.html">
    <span class="rounded-2xl bg-peach p-2.5 text-rust">${icon("bowl", 28)}</span>
    <span class="font-title text-lg font-semibold tracking-tight text-charcoal sm:text-2xl">PureStreetFood<span class="text-rust">Bites</span></span>
  </a>`;

async function showNavbar() {
  const user = await getCurrentUser();

  let account = `<a class="flex items-center gap-2 font-semibold text-charcoal" href="login.html">${icon("user")} Log in</a>`;
  if (user) {
    account = `
      <details class="relative">
        <summary class="font-semibold text-charcoal">Hi, ${safeText(user.name)}</summary>
        <div class="absolute z-10 mt-2 w-48 rounded-2xl border border-line bg-white p-4 shadow-lg lg:right-0">
          ${user.role === "admin" ? '<a class="block pb-3 hover:text-rust" href="admin.html">Admin dashboard</a>' : ""}
          <a class="block pb-3 hover:text-rust" href="profile.html">My profile</a>
          <button class="logout hover:text-rust">Log out</button>
        </div>
      </details>`;
  }

  const reviewButton = `<a class="btn btn-main" href="write-review.html">Write a Review ${icon("right")}</a>`;

  document.getElementById("navbar").innerHTML = `
    <p class="flex items-center justify-center gap-2 bg-mint p-2 text-sm font-medium text-green md:text-base">
      ${icon("shield")} A hygiene-aware street food guide to Bangladesh
    </p>
    <header class="border-b border-line bg-white py-5">
      <div class="container-page flex items-center justify-between">
        ${logo}
        <nav class="hidden gap-4 text-sm whitespace-nowrap lg:flex xl:gap-6 xl:text-base">${navLinks}</nav>
        <div class="hidden items-center gap-4 text-sm whitespace-nowrap lg:flex xl:gap-6 xl:text-base">${account} ${reviewButton}</div>
        <button id="menu-button" class="rounded-2xl border border-line p-3 text-charcoal lg:hidden" aria-label="Open or close menu">${icon("menu")}</button>
      </div>
      <div id="mobile-menu" class="container-page hidden lg:hidden">
        <nav class="flex flex-col items-start gap-3 py-5">${navLinks}</nav>
        <div class="flex flex-col items-start gap-5">${account} ${reviewButton}</div>
      </div>
    </header>`;

  document.getElementById("menu-button").addEventListener("click", () => {
    document.getElementById("mobile-menu").classList.toggle("hidden");
  });

  document.querySelectorAll(".logout").forEach((button) => {
    button.addEventListener("click", async () => {
      await logout();
      location.href = "index.html";
    });
  });
}

// ---------- Footer ----------
function showFooter() {
  document.getElementById("footer").innerHTML = `
    <footer class="border-t border-line bg-ivory">
      <div class="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          ${logo}
          <p class="mt-4">A student project for exploring Bangladesh’s street food. Vendor listings and ratings are illustrative, not inspections.</p>
        </div>
        <div>
          <p class="mb-3 font-semibold text-charcoal">Explore</p>
          <div class="flex flex-wrap gap-5">
            <a class="hover:text-rust" href="dishes.html">Dishes</a>
            <a class="hover:text-rust" href="areas.html">Area Guides</a>
            <a class="hover:text-rust" href="vendors.html">Vendors</a>
            <a class="hover:text-rust" href="hygiene-tips.html">Hygiene Tips</a>
          </div>
        </div>
        <div>
          <p class="mb-3 font-semibold text-charcoal">Community</p>
          <div class="flex flex-wrap gap-5">
            <a class="hover:text-rust" href="reviews.html">Reviews</a>
            <a class="hover:text-rust" href="write-review.html">Write a review</a>
            <a class="hover:text-rust" href="admin.html">Admin</a>
          </div>
        </div>
      </div>
      <p class="container-page border-t border-line py-4">© 2026 ${SITE_NAME}</p>
    </footer>`;
}

// ---------- Cards ----------
function dishCard(dish) {
  return `
    <a class="card" href="dish.html?slug=${dish.slug}">
      <div class="relative">
        <img class="h-60 w-full object-cover" src="${dish.image}" alt="${dish.name}">
        <span class="badge absolute bottom-4 left-5">${dish.category}</span>
      </div>
      <div class="p-6">
        <h3 class="title-small">${dish.name}</h3>
        <p class="my-3">${dish.description}</p>
        <span class="link">Explore dish ${icon("right")}</span>
      </div>
    </a>`;
}

function hygieneBadge(hygiene) {
  return `<span class="badge badge-${hygiene.toLowerCase()}">${icon("shield", 16)} ${hygiene} hygiene</span>`;
}

function vendorCard(vendor) {
  return `
    <a class="card" href="vendor.html?slug=${vendor.slug}">
      <div class="relative">
        <img class="h-60 w-full object-cover object-top" src="${vendor.image}" alt="${vendor.name}">
        <div class="absolute bottom-4 left-5">${hygieneBadge(vendor.hygiene)}</div>
      </div>
      <div class="p-6">
        <h3 class="title-small">${vendor.name}</h3>
        <p class="mt-2 flex items-center gap-2">${icon("pin")} ${vendor.location}</p>
        <p class="my-3">Known for <b class="text-charcoal">${vendor.specialty}</b></p>
        <span class="link">View vendor ${icon("right")}</span>
      </div>
    </a>`;
}

function areaCard(area) {
  return `
    <a class="card" href="area.html?slug=${area.slug}">
      <img class="h-64 w-full object-cover" src="${area.image}" alt="${area.name}">
      <div class="p-6">
        <p class="flex items-center gap-2">${icon("pin")} ${area.location}</p>
        <h3 class="title-small mt-2">${area.name}</h3>
        <p class="my-3">${area.description}</p>
        <p class="mb-3 font-semibold text-rust">${area.popularDishes.join(" · ")}</p>
        <span class="link">View area guide ${icon("right")}</span>
      </div>
    </a>`;
}

// Example: stars(4) gives ★★★★☆
function stars(rating) {
  return `<span class="text-xl text-rust" role="img" aria-label="${rating} out of 5 stars">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</span>`;
}

function reviewCard(review) {
  return `
    <div class="rounded-2xl bg-ivory p-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <b class="text-charcoal">${safeText(review.name)}</b>
        ${stars(review.rating)}
      </div>
      <p class="mt-2 break-words">${safeText(review.comment)}</p>
      <p class="mt-2 text-sm">${review.date}</p>
    </div>`;
}

// Shows a list of cards inside a box
function showCards(boxId, items, cardFunction, emptyText = "Nothing found.") {
  const box = document.getElementById(boxId);
  if (items.length === 0) {
    box.innerHTML = `<p class="message">${emptyText}</p>`;
  } else {
    box.innerHTML = items.map(cardFunction).join("");
  }
}

// ---------- Login check ----------
// If this page needs login, send visitors to the login page.
async function checkLogin() {
  const user = await getCurrentUser();
  if (!user && loginPages.includes(page)) {
    location.replace("login.html?next=" + encodeURIComponent(page + location.search));
  }
}

// ---------- Coming soon message ----------
document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (link && comingSoon.includes(link.getAttribute("href").split("?")[0])) {
    event.preventDefault();
    alert("This page is coming soon.");
  }
});

checkLogin();
showNavbar();
showFooter();
