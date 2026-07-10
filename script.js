document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();

  const sidebar = document.getElementById("sidebar");
  const menuButton = document.getElementById("menuButton");
  const navLinks = document.querySelectorAll(".menu-link");
  const clock = document.getElementById("clock");
  const alarmList = document.getElementById("alarmList");
  const alarmCount = document.getElementById("alarmCount");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const newJobButton = document.getElementById("newJobButton");
  const closeModalButton = document.getElementById("closeModalButton");
  const jobForm = document.getElementById("jobForm");
  const jobsTableBody = document.getElementById("jobsTableBody");

  setInterval(() => {
    clock.textContent = new Date().toLocaleTimeString("en-GB");
  }, 1000);

  menuButton.addEventListener("click", () => sidebar.classList.toggle("open"));
  navLinks.forEach(link => link.addEventListener("click", () => {
    navLinks.forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    sidebar.classList.remove("open");
  }));

  function updateAlarmCount() {
    alarmCount.textContent = alarmList.querySelectorAll(".alarm-row").length;
  }

  alarmList.addEventListener("click", event => {
    const button = event.target.closest(".ack-button");
    if (!button) return;
    button.closest(".alarm-row").remove();
    updateAlarmCount();
  });

  document.getElementById("ackAll").addEventListener("click", () => {
    alarmList.innerHTML = '<div class="alarm-row"><span class="alarm-level">OK</span><div><strong>No active alarms</strong><small>System clear</small></div></div>';
    alarmCount.textContent = "0";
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
  modalBackdrop.addEventListener("click", e => {
    if (e.target === modalBackdrop) closeModal();
  });

  jobForm.addEventListener("submit", event => {
    event.preventDefault();
    const title = document.getElementById("jobTitle").value.trim();
    const location = document.getElementById("jobLocation").value.trim();
    const priority = document.getElementById("jobPriority").value;
    const nextId = "WO-" + (215 + jobsTableBody.children.length);
    const pClass = priority.toLowerCase();

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${nextId}</td>
      <td>${escapeHtml(title)}</td>
      <td>${escapeHtml(location)}</td>
      <td><span class="priority ${pClass}">${priority}</span></td>
      <td><span class="badge standby">PLANNED</span></td>`;
    jobsTableBody.prepend(row);
    closeModal();
  });

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
  }

  updateAlarmCount();
});