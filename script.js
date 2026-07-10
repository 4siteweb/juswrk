document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();

  const sidebar = document.getElementById("sidebar");
  const menuButton = document.getElementById("menuButton");
  const menuLinks = document.querySelectorAll(".menu-link");
  const newJobButton = document.getElementById("newJobButton");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalButton = document.getElementById("closeModalButton");
  const jobForm = document.getElementById("jobForm");
  const jobsTableBody = document.getElementById("jobsTableBody");

  menuButton.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      sidebar.classList.remove("open");
    });
  });

  function openModal() {
    modalBackdrop.hidden = false;
    document.getElementById("jobTitle").focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    jobForm.reset();
  }

  newJobButton.addEventListener("click", openModal);
  closeModalButton.addEventListener("click", closeModal);

  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modalBackdrop.hidden) closeModal();
  });

  jobForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("jobTitle").value.trim();
    const customer = document.getElementById("customerName").value.trim();
    const location = document.getElementById("jobLocation").value.trim();

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${escapeHtml(title)}</td>
      <td>${escapeHtml(customer)}</td>
      <td>${escapeHtml(location)}</td>
      <td><span class="status status-booked">Booked</span></td>
    `;

    jobsTableBody.prepend(row);
    closeModal();
  });

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
  }
});
