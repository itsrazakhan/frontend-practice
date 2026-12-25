
const toastContainer = document.querySelector(".toast-container");
const successBtn = document.querySelector(".success-btn");
const errorBtn = document.querySelector(".error-btn");
const warningBtn = document.querySelector(".warning-btn");

function showToast(message, type) {
  const toast = document.createElement("div");
  toast.classList.add("toast", type);

  const p = document.createElement("p");
  p.textContent = message;

  const closeBtn = document.createElement("button");
  closeBtn.classList.add("close-btn");
  closeBtn.setAttribute("aria-label", "Close notification");
  closeBtn.textContent = "×";

  toast.append(p, closeBtn);
  toastContainer.append(toast);

  function clearToast() {
    toast.classList.add("removing");

    toast.addEventListener("animationend", () => {
      toast.remove();
    }, { once: true });
  }

  closeBtn.addEventListener("click", clearToast);

  setTimeout(clearToast, 3000);
}

successBtn.addEventListener("click", () => {
  showToast("This is a success message!", "success");
});

errorBtn.addEventListener("click", () => {
  showToast("This is an error message!", "error");
});

warningBtn.addEventListener("click", () => {
  showToast("This is a warning message!", "warning");
});
