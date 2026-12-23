const input = document.querySelector("#input");
const btn = document.querySelector("#btn");
const icon = document.querySelector("#img");

btn.addEventListener("click", () => {
  if (input.type === "password") {
    input.type = "text";
    icon.src = "./assets/eye-off.svg";
    btn.ariaLabel = "Hide password";
  } else {
    input.type = "password";
    icon.src = "./assets/eye.svg";
    btn.ariaLabel = "Show password";
  }
});