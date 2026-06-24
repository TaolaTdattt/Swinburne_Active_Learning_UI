// Setup Chart.js Defaults for Dark Theme
Chart.defaults.color = '#94a3b8';
Chart.defaults.font.family = "'Inter', -apple-system, sans-serif";

let engagementChartInstance = null;
let behaviorChartInstance = null;
let studentFocusChartInstance = null;

document.addEventListener('DOMContentLoaded', () => {
    initDashboardCharts();
});

function initDashboardCharts() {
    // 1. Engagement Over Time (Line Chart)
    const canvasEngagement = document.getElementById('engagementChart');
    if(!canvasEngagement) return;
    
    const ctxEngagement = canvasEngagement.getContext('2d');
    
    // Gradient for line chart
    const gradient = ctxEngagement.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(230, 0, 40, 0.4)'); // Swinburne red translucent
    gradient.addColorStop(1, 'rgba(230, 0, 40, 0.0)');

    engagementChartInstance = new Chart(ctxEngagement, {
        type: 'line',
        data: {
            labels: ['08:00', '08:15', '08:30', '08:45', '09:00', '09:15', '09:30'],
            datasets: [{
                label: 'Mức độ tập trung (%)',
                data: [65, 75, 82, 90, 85, 70, 88],
                borderColor: '#E60028',
                backgroundColor: gradient,
                borderWidth: 3,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#E60028',
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 17, 21, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#e2e8f0',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });

    // Add event listener to filter
    const metricFilter = document.getElementById('engagementMetricFilter');
    if(metricFilter) {
        metricFilter.addEventListener('change', (e) => {
            const val = e.target.value;
            let newData = [];
            let newLabel = '';
            
            if(val === 'focus') {
                newData = [65, 75, 82, 90, 85, 70, 88];
                newLabel = 'Mức độ tập trung (%)';
            } else if (val === 'interaction') {
                newData = [40, 55, 60, 45, 80, 75, 90];
                newLabel = 'Mức độ tương tác (%)';
            } else if (val === 'discussion') {
                newData = [30, 40, 85, 90, 88, 60, 50];
                newLabel = 'Mức độ thảo luận (%)';
            } else if (val === 'handraise') {
                newData = [5, 12, 8, 25, 10, 5, 15];
                newLabel = 'Giơ tay phát biểu (lượt)';
            }
            
            engagementChartInstance.data.datasets[0].data = newData;
            engagementChartInstance.data.datasets[0].label = newLabel;
            engagementChartInstance.update();
        });
    }
}

// Function to render/update specific student chart in Focus View
window.renderStudentFocusChart = function(studentData) {
    const canvasFocus = document.getElementById('studentFocusChart');
    if(!canvasFocus) return;
    
    const ctx = canvasFocus.getContext('2d');
    
    if (studentFocusChartInstance) {
        studentFocusChartInstance.destroy();
    }

    // Generate some mock data based on student's average score for realism
    const base = studentData.score;
    const dataPoints = [
        Math.max(0, base - 10), 
        Math.min(100, base + 5), 
        base, 
        Math.max(0, base - 15), 
        Math.min(100, base + 10)
    ];

    studentFocusChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Tập trung', 'Tương tác', 'Thảo luận', 'Làm bài', 'Chuyên cần'],
            datasets: [{
                label: studentData.name,
                data: dataPoints,
                backgroundColor: [
                    '#10b981',
                    '#3b82f6',
                    '#f59e0b',
                    '#8b5cf6',
                    '#E60028'
                ],
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#94a3b8' }
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 17, 21, 0.9)'
                }
            }
        }
    });
}
