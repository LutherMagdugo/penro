// Chart.js Example Graph (Bar)
const ctx = document.getElementById('recordsChart');
if (ctx) {
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Records', 'Approvals', 'Depreciation', 'COA Forms'],
      datasets: [{
        label: 'System Data',
        data: [120, 8, 45, 12],
        backgroundColor: ['#006400', '#228B22', '#32CD32', '#90EE90']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

// Chart.js Line Chart (Trends)
const trendsCtx = document.getElementById('trendsChart');
if (trendsCtx) {
  new Chart(trendsCtx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Records Added',
        data: [20, 35, 40, 25, 50, 60],
        borderColor: '#006400',
        backgroundColor: 'rgba(0,100,0,0.2)',
        fill: true,
        tension: 0.3 // smooth curve
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: true } },
      scales: { y: { beginAtZero: true } }
    }
  });
}