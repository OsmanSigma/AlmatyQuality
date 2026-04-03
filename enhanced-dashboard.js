console.log('🚀 Dashboard script loaded');

// Функция для инициализации графиков
function initializeCharts() {
    console.log('📊 Initializing charts...');
    console.log('Chart.js available:', typeof Chart !== 'undefined');
    console.log('CSV Data available:', typeof window.districtsCSVData !== 'undefined');
    
    // Получить первый район и инициализировать графики
    if (window.districtsCSVData) {
        const firstDistrict = Object.keys(window.districtsCSVData)[0];
        console.log('First district:', firstDistrict);
        
        if (firstDistrict && window.Chart) {
            const csvData = window.districtsCSVData[firstDistrict];
            
            // Traffic Chart
            const trafficCtx = document.getElementById('trafficChart');
            if (trafficCtx && csvData && csvData.timestamps) {
                try {
                    new Chart(trafficCtx, {
                        type: 'line',
                        data: {
                            labels: csvData.timestamps,
                            datasets: [{
                                label: 'Average Speed (km/h)',
                                data: csvData.traffic || [],
                                borderColor: '#FF6B6B',
                                backgroundColor: 'rgba(255, 107, 107, 0.1)',
                                fill: true,
                                tension: 0.4
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: true,
                            plugins: { legend: { display: true } },
                            scales: { y: { beginAtZero: true } }
                        }
                    });
                    console.log('✅ Traffic chart created');
                } catch (e) {
                    console.error('❌ Traffic chart error:', e);
                }
            }
            
            // Gas Chart
            const gasCtx = document.getElementById('gasChart');
            if (gasCtx && csvData && csvData.timestamps) {
                try {
                    new Chart(gasCtx, {
                        type: 'line',
                        data: {
                            labels: csvData.timestamps,
                            datasets: [
                                {
                                    label: 'PM2.5 (µg/m³)',
                                    data: csvData.pm25 || [],
                                    borderColor: '#4ECDC4',
                                    backgroundColor: 'rgba(78, 205, 196, 0.1)',
                                    fill: true,
                                    tension: 0.4
                                },
                                {
                                    label: 'PM10 (µg/m³)',
                                    data: csvData.pm10 || [],
                                    borderColor: '#FFD93D',
                                    backgroundColor: 'rgba(255, 217, 61, 0.1)',
                                    fill: true,
                                    tension: 0.4
                                },
                                {
                                    label: 'NO2 (µg/m³)',
                                    data: csvData.no2 || [],
                                    borderColor: '#95E1D3',
                                    backgroundColor: 'rgba(149, 225, 211, 0.1)',
                                    fill: true,
                                    tension: 0.4
                                }
                            ]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: true,
                            plugins: { legend: { display: true } },
                            scales: { y: { beginAtZero: true } }
                        }
                    });
                    console.log('✅ Gas chart created');
                } catch (e) {
                    console.error('❌ Gas chart error:', e);
                }
            }
            
            // Update values
            const pm25El = document.getElementById('pm25Value');
            const pm10El = document.getElementById('pm10Value');
            const no2El = document.getElementById('no2Value');
            const trafficEl = document.getElementById('currentTraffic');
            
            if (pm25El && csvData.pm25) pm25El.textContent = csvData.pm25[csvData.pm25.length - 1];
            if (pm10El && csvData.pm10) pm10El.textContent = csvData.pm10[csvData.pm10.length - 1];
            if (no2El && csvData.no2) no2El.textContent = csvData.no2[csvData.no2.length - 1];
            if (trafficEl && csvData.traffic) trafficEl.textContent = 'Average speed: ' + csvData.traffic[csvData.traffic.length - 1] + ' km/h';
            
            console.log('✅ All values updated');
        }
    }
}

// Выполнить инициализацию сразу если DOM готов, или при загрузке DOM
if (document.readyState === 'loading') {
    console.log('📄 DOM still loading, waiting for DOMContentLoaded...');
    document.addEventListener('DOMContentLoaded', initializeCharts);
} else {
    console.log('📄 DOM already loaded, initializing now...');
    initializeCharts();
}

// Handle district selection from map
window.selectDistrictFromMap = function(districtName) {
    console.log('📍 District selected:', districtName);
    
    if (!window.districtsCSVData || !window.districtsCSVData[districtName]) {
        console.warn('No data for district:', districtName);
        return;
    }
    
    const csvData = window.districtsCSVData[districtName];
    
    // Update text values
    const pm25El = document.getElementById('pm25Value');
    const pm10El = document.getElementById('pm10Value');
    const no2El = document.getElementById('no2Value');
    const trafficEl = document.getElementById('currentTraffic');
    
    if (pm25El && csvData.pm25) pm25El.textContent = csvData.pm25[csvData.pm25.length - 1];
    if (pm10El && csvData.pm10) pm10El.textContent = csvData.pm10[csvData.pm10.length - 1];
    if (no2El && csvData.no2) no2El.textContent = csvData.no2[csvData.no2.length - 1];
    if (trafficEl && csvData.traffic) trafficEl.textContent = 'Average speed: ' + csvData.traffic[csvData.traffic.length - 1] + ' km/h';
    
    console.log('✅ Values updated for:', districtName);
};
