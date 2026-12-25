// All data comes from this file.
// Now it uses data.js. Member 3 will change these functions to use fetch().
// Example: const response = await fetch(API_URL + "/dishes");

const API_URL = "/api"; // change this if the backend has another address

// GET /api/dishes
async function getDishes() {
  return dishes;
}

// GET /api/dishes/:slug
async function getDish(slug) {
  return dishes.find((dish) => dish.slug === slug);
}

// GET /api/areas
async function getAreas() {
  return areas;
}

// GET /api/areas/:slug
async function getArea(slug) {
  return areas.find((area) => area.slug === slug);
}

// GET /api/vendors
async function getVendors() {
  return vendors;
}

// GET /api/vendors/:slug
async function getVendor(slug) {
  return vendors.find((vendor) => vendor.slug === slug);
}

// All reviews: the samples and the ones written in this browser.
// Only for testing without the backend.
function allReviews() {
  const newReviews = JSON.parse(localStorage.getItem("reviews")) || [];
  return newReviews.concat(sampleReviews);
}

// GET /api/reviews (approved reviews only)
async function getReviews() {
  return allReviews().filter((review) => review.status === "Approved");
}

// GET /api/reviews/mine (reviews of the logged-in user only)
async function getMyReviews() {
  const user = await getCurrentUser();
  return allReviews().filter((review) => review.email === user.email);
}

// POST /api/reviews
async function addReview(vendorSlug, rating, comment) {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Please log in to write a review.");
  }
  const newReviews = JSON.parse(localStorage.getItem("reviews")) || [];
  newReviews.unshift({
    vendorSlug: vendorSlug,
    email: user.email,
    name: user.name,
    rating: rating,
    comment: comment,
    date: new Date().toISOString().slice(0, 10),
    status: "Pending"
  });
  localStorage.setItem("reviews", JSON.stringify(newReviews));
}

// GET /api/auth/me
async function getCurrentUser() {
  return JSON.parse(localStorage.getItem("user"));
}

// POST /api/auth/login
async function login(email, password) {
  const user = testUsers.find((u) => u.email === email && u.password === password);
  if (!user) {
    throw new Error("Email or password is incorrect.");
  }
  localStorage.setItem("user", JSON.stringify({ name: user.name, email: user.email, role: user.role }));
}

// POST /api/auth/register
// Only logs the new user in for now. Member 3 will save the account in MongoDB.
async function register(name, email, password) {
  if (testUsers.some((u) => u.email === email)) {
    throw new Error("An account with this email already exists.");
  }
  localStorage.setItem("user", JSON.stringify({ name: name, email: email, role: "user" }));
}

// PUT /api/auth/me
async function updateName(name) {
  const user = await getCurrentUser();
  user.name = name;
  localStorage.setItem("user", JSON.stringify(user));
}

// POST /api/auth/logout
async function logout() {
  localStorage.removeItem("user");
}
