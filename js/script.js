const showMoreBtn = document.getElementById("show-more-btn");
const hiddenProjects = document.querySelectorAll(".hidden-project");

if (showMoreBtn) {
    showMoreBtn.addEventListener("click", () => {
        hiddenProjects.forEach((project) => {
            project.classList.toggle("hidden-project");
        });
        if (showMoreBtn.textContent === "Show More Projects") {
            showMoreBtn.textContent = "Show Less Projects";
        } else {
            showMoreBtn.textContent = "Show More Projects";
        };

    });
}
