
const buttons = document.querySelectorAll(".faq-question");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const faqItem = button.closest(".faq-item");
    const isActive = faqItem.classList.contains("active");

    // Close all FAQ items
    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("active");
      item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    // Open the clicked item if it was previously closed
    if (!isActive) {
      faqItem.classList.add("active");
      button.setAttribute("aria-expanded", "true");
    }
  });
});
