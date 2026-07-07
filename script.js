const toggleButtons = document.querySelectorAll(".toggle-button");
const panels = document.querySelectorAll(".set-panel");
const stage = document.querySelector(".set-stage");
const progressBar = document.querySelector("#progressBar");

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    toggleButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
    panels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === view);
    });
    if (stage) stage.dataset.current = view;
  });
});

function updateProgress() {
  const scrollTop = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? (scrollTop / max) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

