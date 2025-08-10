const apiKey = '89cabe3e55b24df49450235ca713909b';
document.getElementById('weatherForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const city = document.getElementById('cityInput').value.trim();
    const resultDiv = document.getElementById('result');
    resultDiv.textContent = 'Loading...';

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
        );
        const data = await response.json();
        console.log(data); // <-- Add this line
        if (!response.ok) {
            resultDiv.textContent = `City not found or API error: ${data.message}`;
            return;
        }
        const temp = data.main.temp;
        resultDiv.textContent = `Current temperature in ${data.name}: ${temp}°C`;
    } catch (error) {
        resultDiv.textContent = 'Error fetching weather data.';
    }
});