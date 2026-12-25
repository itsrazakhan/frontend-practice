const tabList = document.querySelector('[role="tablist"]');
const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

function activateTab(selectedTab, moveFocus = false) {
  const selectedPanelId = selectedTab.getAttribute("aria-controls");

  tabs.forEach((tab) => {
    const isSelected = tab === selectedTab;
    tab.classList.toggle("active", isSelected);
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
  });

  panels.forEach((panel) => {
    const isSelected = panel.id === selectedPanelId;
    panel.classList.toggle("active", isSelected);
    panel.hidden = !isSelected;
  });

  if (moveFocus) selectedTab.focus();
}

tabList.addEventListener("click", (event) => {
  const clickedTab = event.target.closest('[role="tab"]');
  if (clickedTab && tabList.contains(clickedTab)) activateTab(clickedTab);
});

tabList.addEventListener("keydown", (event) => {
  const currentIndex = tabs.indexOf(document.activeElement);
  if (currentIndex === -1) return;

  let nextIndex = currentIndex;
  switch (event.key) {
    case "ArrowRight": nextIndex = (currentIndex + 1) % tabs.length; break;
    case "ArrowLeft": nextIndex = (currentIndex - 1 + tabs.length) % tabs.length; break;
    case "Home": nextIndex = 0; break;
    case "End": nextIndex = tabs.length - 1; break;
    default: return;
  }

  event.preventDefault();
  activateTab(tabs[nextIndex], true);
});