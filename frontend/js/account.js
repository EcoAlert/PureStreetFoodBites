// Used by login.html and signup.html
const form = document.getElementById("account-form");
const message = document.getElementById("message");
const nameInput = document.getElementById("name"); // only on signup.html

// After login, go back to the page the visitor wanted
let next = new URLSearchParams(location.search).get("next") || "";
if (loginPages.includes(next.split("?")[0])) {
  showMessage("Please log in or sign up to open that page.");
  document.getElementById("switch-link").search = "?next=" + encodeURIComponent(next);
} else {
  next = "index.html";
}

function showMessage(text) {
  message.textContent = text;
  message.classList.remove("hidden");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = document.getElementById("email").value.toLowerCase();
  const password = document.getElementById("password").value;

  try {
    if (nameInput) {
      await register(nameInput.value, email, password);
    } else {
      await login(email, password);
    }
    location.href = next;
  } catch (error) {
    showMessage(error.message);
  }
});
