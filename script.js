// BUY NOW BUTTON ALERT
document.getElementById("buyNowBtn").addEventListener("click", function() {
  alert("🛒 Thank you for your interest in SmartWatch X!");
});
// DARK/LIGHT MODE TOGGLE
const modeToggle = document.getElementById("modeToggle");
let darkMode = true;

modeToggle.addEventListener("click", () => {
  darkMode = !darkMode;
  document.body.classList.toggle("light-mode");

  // Change button text
  modeToggle.textContent = darkMode ? "Toggle Dark/Light Mode" : "Toggle Dark Mode";
});
