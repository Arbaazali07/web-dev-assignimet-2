console.log("1️⃣ Sync Start");

const apiKey = "b3c598a0a428cb82b421c18eab3ed07c";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");
const historyDiv = document.getElementById("history");
const consoleDiv = document.getElementById("console");

console.log("2️⃣ Sync End");



Promise.resolve().then(() => {
    logToScreen("Promise.then (Microtask)");
});

setTimeout(() => {
    logToScreen("setTimeout (Macrotask)");
}, 0);



searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "") {
        alert("Please enter a city name");
        return;
    }
    fetchWeather(city);
});



async function fetchWeather(city) {

    logToScreen("[ASYNC] Start fetching");

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);
        saveToHistory(city);

        logToScreen("[ASYNC] Data received");

    } catch (error) {
        weatherInfo.innerHTML = `<p style="color:red;">City not found</p>`;
        logToScreen("[ERROR] " + error.message);
    }
}



function displayWeather(data) {
    weatherInfo.innerHTML = `
        <p><strong>City</strong> : ${data.name}, ${data.sys.country}</p>
        <p><strong>Temp</strong> : ${data.main.temp} °C</p>
        <p><strong>Weather</strong> : ${data.weather[0].main}</p>
        <p><strong>Humidity</strong> : ${data.main.humidity}%</p>
        <p><strong>Wind</strong> : ${data.wind.speed} m/s</p>
    `;
}


function saveToHistory(city) {
    let cities = JSON.parse(localStorage.getItem("cities")) || [];

    if (!cities.includes(city)) {
        cities.push(city);
        localStorage.setItem("cities", JSON.stringify(cities));
    }

    loadHistory();
}

function loadHistory() {
    historyDiv.innerHTML = "";
    let cities = JSON.parse(localStorage.getItem("cities")) || [];

    cities.forEach(city => {
        const btn = document.createElement("button");
        btn.textContent = city;
        btn.onclick = () => fetchWeather(city);
        historyDiv.appendChild(btn);
    });
}

loadHistory();



function logToScreen(message) {
    const p = document.createElement("p");
    p.textContent = message;
    consoleDiv.appendChild(p);
}