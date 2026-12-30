const details = document.querySelectorAll(".faq details");

details.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    details.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

const siteTabs = [...document.querySelectorAll(".site-tab")];
const sitePanels = document.querySelectorAll("[data-view-panel]");
const introSections = document.querySelectorAll(".view-intro");

function openSiteView(view, shouldScroll = true, updateHistory = false) {
  const knownView = siteTabs.some((tab) => tab.dataset.view === view);
  if (!knownView) view = "services";

  if (updateHistory && window.location.hash !== `#${view}`) {
    window.history.pushState({ view }, "", `#${view}`);
  }

  siteTabs.forEach((tab) => {
    const active = tab.dataset.view === view;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });

  sitePanels.forEach((panel) => {
    const active = panel.dataset.viewPanel === view;
    panel.hidden = !active;
    panel.classList.toggle("active", active);
    panel.tabIndex = active ? 0 : -1;
  });

  introSections.forEach((section) => {
    section.hidden = view !== "services";
  });

  if (shouldScroll) window.scrollTo({ top: 0, behavior: "smooth" });
}

siteTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => openSiteView(tab.dataset.view, true, true));
  tab.addEventListener("keydown", (event) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % siteTabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + siteTabs.length) % siteTabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = siteTabs.length - 1;
    if (nextIndex === index) return;
    event.preventDefault();
    siteTabs[nextIndex].focus();
    openSiteView(siteTabs[nextIndex].dataset.view, false);
  });
});

document.querySelectorAll("[data-open-view]").forEach((button) => {
  button.addEventListener("click", () => openSiteView(button.dataset.openView, true, true));
});

function viewFromHash() {
  const view = window.location.hash.slice(1);
  if (view === "pricing" || view === "process" || view === "faq") return view;
  return "services";
}

window.addEventListener("popstate", () => openSiteView(viewFromHash(), false));
openSiteView(viewFromHash(), false);

const serviceTabs = [...document.querySelectorAll(".service-tab")];
const servicePanels = document.querySelectorAll(".service-panel");

function openServiceTab(tab) {
  const target = tab.dataset.tab;
  serviceTabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  });
  servicePanels.forEach((panel) => {
    const active = panel.dataset.panel === target;
    panel.hidden = !active;
    panel.classList.toggle("active", active);
  });
}

serviceTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => openServiceTab(tab));
  tab.addEventListener("keydown", (event) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % serviceTabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + serviceTabs.length) % serviceTabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = serviceTabs.length - 1;
    if (nextIndex === index) return;
    event.preventDefault();
    serviceTabs[nextIndex].focus();
    openServiceTab(serviceTabs[nextIndex]);
  });
});
