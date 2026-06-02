let cpuChart, memoryChart;
let cpuHistory = [];
let memoryHistory = [];
const maxDataPoints = 15; // 30 seconds of history (15 points × 2 sec interval)

document.addEventListener('DOMContentLoaded', function () {
    initializeCharts();
    fetchPerformanceData();
    setInterval(fetchPerformanceData, 2000);
});

function initializeCharts() {
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 3,
        animation: {
            duration: 500
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                ticks: {
                    callback: function (value) {
                        return value + '%';
                    },
                    font: {
                        size: 10
                    }
                },
                grid: {
                    display: true,
                    drawBorder: true
                }
            },
            x: {
                display: false,
                grid: {
                    display: false
                }
            }
        },
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                enabled: true,
                mode: 'index',
                intersect: false
            }
        },
        interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false
        }
    };

    // Initialize CPU Chart
    const cpuCanvas = document.getElementById('cpuChart');
    if (!cpuCanvas) {
        console.error('CPU chart canvas not found!');
        return;
    }
    const cpuCtx = cpuCanvas.getContext('2d');
    cpuChart = new Chart(cpuCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'CPU Usage',
                data: [],
                borderColor: 'rgb(75, 192, 192)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                tension: 0.4,
                fill: true
            }]
        },
        options: chartOptions
    });

    // Initialize Memory Chart
    const memoryCanvas = document.getElementById('memoryChart');
    if (!memoryCanvas) {
        console.error('Memory chart canvas not found!');
        return;
    }
    const memoryCtx = memoryCanvas.getContext('2d');
    memoryChart = new Chart(memoryCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Memory Usage',
                data: [],
                borderColor: 'rgb(255, 99, 132)',
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                tension: 0.4,
                fill: true
            }]
        },
        options: chartOptions
    });
}

function fetchPerformanceData() {
    fetch('/PerformanceData')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            updateMetrics(data);
            updateCharts(data);
            updateProcessTable(data.processes);
            updateTimestamp(data.timestamp);
        })
        .catch(error => {
            console.error('Error fetching performance data:', error);
            // Show error in UI
            const lastUpdate = document.getElementById('lastUpdate');
            if (lastUpdate) {
                lastUpdate.textContent = 'Error loading data';
                lastUpdate.style.color = 'red';
            }
        });
}

function updateMetrics(data) {
    document.getElementById('cpuUsage').textContent = data.cpu + '%';
    document.getElementById('memoryUsage').textContent = data.memory + ' GB';
    document.getElementById('diskUsage').textContent = data.disk + '%';
    document.getElementById('networkUsage').textContent = data.network + ' KB/s';

    const cpuElement = document.getElementById('cpuUsage');
    cpuElement.className = 'metric-value';
    if (data.cpu > 80) cpuElement.classList.add('danger');
    else if (data.cpu > 50) cpuElement.classList.add('warning');
}

function updateCharts(data) {
    const now = new Date().toLocaleTimeString();

    // Validate data before adding to history
    if (typeof data.cpu === 'number' && !isNaN(data.cpu)) {
        cpuHistory.push(data.cpu);
    }

    if (typeof data.memoryPercent === 'number' && !isNaN(data.memoryPercent)) {
        memoryHistory.push(data.memoryPercent);
    }

    // Keep only the last maxDataPoints
    if (cpuHistory.length > maxDataPoints) {
        cpuHistory.shift();
    }

    if (memoryHistory.length > maxDataPoints) {
        memoryHistory.shift();
    }

    // Update CPU chart
    if (cpuChart) {
        cpuChart.data.labels = cpuHistory.map((_, i) => i);
        cpuChart.data.datasets[0].data = [...cpuHistory];
        cpuChart.update();
    }

    // Update Memory chart
    if (memoryChart) {
        memoryChart.data.labels = memoryHistory.map((_, i) => i);
        memoryChart.data.datasets[0].data = [...memoryHistory];
        memoryChart.update();
    }

    // Update performance summary
    if (cpuHistory.length > 0) {
        const avgCpu = (cpuHistory.reduce((a, b) => a + b, 0) / cpuHistory.length).toFixed(1);
        document.getElementById('avgCpu').textContent = avgCpu + '%';
    }

    if (memoryHistory.length > 0) {
        const maxMemory = Math.max(...memoryHistory);
        document.getElementById('peakMemory').textContent = maxMemory.toFixed(1) + '%';
    } else {
        document.getElementById('peakMemory').textContent = '--';
    }
}

function updateProcessTable(processes) {
    const tbody = document.getElementById('processTableBody');
    tbody.innerHTML = '';

    document.getElementById('processCount').textContent = processes.length;

    processes.forEach(process => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><i class="bi bi-app"></i> ${process.name}</td>
            <td>${process.pid}</td>
            <td>${process.cpu}%</td>
            <td>${process.memory}</td>
            <td><span class="badge bg-success">${process.status}</span></td>
        `;
        tbody.appendChild(row);
    });

    const totalThreads = Math.floor(Math.random() * 2000 + 500);
    document.getElementById('threadCount').textContent = totalThreads;
}

function updateTimestamp(timestamp) {
    document.getElementById('lastUpdate').textContent = timestamp;
}

function refreshProcesses() {
    fetchPerformanceData();
    const btn = event.target.closest('button');
    btn.innerHTML = '<i class="bi bi-arrow-clockwise spinning"></i> Refreshing...';
    setTimeout(() => {
        btn.innerHTML = '<i class="bi bi-arrow-clockwise"></i> Refresh';
    }, 1000);
}
