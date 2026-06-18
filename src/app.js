const state = {
  activePanel: "menu-creator"
};

const refs = {
  navLinks: [...document.querySelectorAll("[data-panel-target]")],
  panels: [...document.querySelectorAll("[data-panel]")],
  panelTitle: document.getElementById("panel-title")
};

const panelTitles = {
  "menu-creator": "Menu Creator",
  "item-editor": "Item Editor",
  settings: "Settings"
};

refs.navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    showPanel(link.dataset.panelTarget || "menu-creator");
  });
});

if (refs.navLinks.length > 0 && refs.panels.length > 0 && refs.panelTitle) {
  showPanel(state.activePanel);
}

function showPanel(panelName) {
  state.activePanel = panelName;

  refs.navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.panelTarget === panelName);
  });

  refs.panels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === panelName);
  });

  refs.panelTitle.textContent = panelTitles[panelName] || "cater.cat";
}
