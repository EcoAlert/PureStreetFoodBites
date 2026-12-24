// All data comes from this file.
// Now it uses data.js. Member 3 will change these functions to use fetch().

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
  localStorage.setItem("user", JSON.stringify({ name: user.name, role: user.role }));
}

// POST /api/auth/register
// Only logs the new user in for now. Member 3 will save the account in MongoDB.
async function register(name, email, password) {
  if (testUsers.some((u) => u.email === email)) {
    throw new Error("An account with this email already exists.");
  }
  localStorage.setItem("user", JSON.stringify({ name: name, role: "user" }));
}

// POST /api/auth/logout
async function logout() {
  localStorage.removeItem("user");
}
