function showSection(id, event) {
  document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));

  const section = document.getElementById(id);
  if (section) section.classList.add('active');

  event.currentTarget.classList.add('active');
}

function saveResponse(btn) {
  const row = btn.closest("tr");
  const status = row.querySelector("select").value;
  const response = row.querySelector("textarea").value;
  const badge = row.querySelector(".badge");

  if (status === "Resolved") badge.className = "badge bg-success";
  else if (status === "In Progress") badge.className = "badge bg-info";
  else if (status === "Invalid") badge.className = "badge bg-danger";
  else badge.className = "badge bg-warning";

  badge.textContent = status;

  alert(`Response saved:\nStatus: ${status}\nResponse: ${response}`);
}

function filterCategory() {
  const filter = document.getElementById("categoryFilter").value;
  document.querySelectorAll("#reportTable tr[data-category]").forEach(tr => {
    tr.style.display = (filter === "all" || tr.dataset.category === filter) ? "" : "none";
  });
}

document.getElementById("darkModeToggle").addEventListener("change", e => {
  document.body.style.background = e.target.checked ? "#212529" : "#f4f4f4";
  document.body.style.color = e.target.checked ? "#f8f9fa" : "#000";
});

function resetSettings() {
  document.getElementById('notifToggle').checked = true;
  document.getElementById('darkModeToggle').checked = false;
  document.body.style.background = '#f4f4f4';
  document.body.style.color = '#000';
  alert('Settings reset to default.');
}

// ====== Charts ======
const trendCtx = document.getElementById('trendChart');
new Chart(trendCtx, {
  type: 'line',
  data: {
    labels: ['May','Jun','Jul','Aug','Sep','Oct'],
    datasets: [
      { label: 'Complaints', data: [12,18,9,14,10,8], borderColor: '#b22222', fill:false },
      { label: 'Suggestions', data: [6,5,8,4,7,10], borderColor: '#555', fill:false }
    ]
  }
});

const catCtx = document.getElementById('catChart');
new Chart(catCtx, {
  type: 'doughnut',
  data: {
    labels: ['Academic Concerns','Campus Cleanliness','Facilities','Admin Services','Academic Services','Student Services','Staff/Faculty','Others'],
    datasets: [{
      data: [24,18,15,8,10,6,12,5],
      backgroundColor: ['#b22222','#8b0000','#d32f2f','#9e9e9e','#757575','#dc3545','#6c757d','#b0b0b0']
    }]
  }
});
