const keyboard = document.querySelector(".keyboard-viewport");
const keys = new Map(Array.from(keyboard.querySelectorAll("[data-code]"), (key) => [key.dataset.code, key]));
const output = document.getElementById("last-key");

function showKeyName(key) {
  output.textContent = key.getAttribute("aria-label") || key.textContent.trim();
}

keyboard.addEventListener("keydown", (event) => {
  const key = keys.get(event.code);
  if (!key) return;
  key.classList.add("pressed");
  if (event.target === keyboard) {
    if (event.code === "Space") event.preventDefault();
    if (!event.repeat) showKeyName(key);
  }
});
keyboard.addEventListener("keyup", (event) => {
  keys.get(event.code)?.classList.remove("pressed");
});

function clearPressedKeys() {
  keyboard.querySelectorAll(".pressed").forEach((key) => key.classList.remove("pressed"));
}
keyboard.addEventListener("focusout", (event) => {
  if (!keyboard.contains(event.relatedTarget)) clearPressedKeys();
});
window.addEventListener("blur", clearPressedKeys);

keyboard.addEventListener("click", (event) => {
  const key = event.target.closest("button[data-code]");
  if (key) showKeyName(key);
});
