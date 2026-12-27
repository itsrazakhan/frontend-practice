
const createBtn = document.querySelector("#btn");
const titleInput = document.querySelector("#dialog-title");
const contentInput = document.querySelector("#dialog-content");

function createDialog() {
  const dialogTitle = titleInput.value.trim();
  const dialogContent = contentInput.value.trim();

  if (!dialogTitle || !dialogContent) {
    alert("Please enter both title and content.");
    return;
  }

  // Prevent multiple dialogs
  if (document.querySelector(".dialog")) return;

  const d = document.createElement("div");
  d.classList.add("dialog");

  const btn = document.createElement("button");
  btn.textContent = "×";
  btn.id = "close-btn";
  btn.setAttribute("aria-label", "Close dialog");

  btn.addEventListener("click", closeDialog);

  const h3 = document.createElement("h3");
  h3.textContent = dialogTitle;

  const p = document.createElement("p");
  p.textContent = dialogContent;

  d.appendChild(btn);
  d.appendChild(h3);
  d.appendChild(p);

  document.body.appendChild(d);
}

function closeDialog() {
  const dialog = document.querySelector(".dialog");

  if (dialog) {
    dialog.remove();
  }
}

createBtn.addEventListener("click", createDialog);
