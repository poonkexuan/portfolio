// Keep only one project open at a time.
const projects = document.querySelectorAll("#work details");

projects.forEach((project) => {
  project.addEventListener("toggle", () => {
    if (!project.open) return;
    projects.forEach((other) => {
      if (other !== project) other.open = false;
    });
  });
});
