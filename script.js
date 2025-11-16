
document.getElementById("btn").addEventListener("click", () => {
    const city = document.getElementById("city").value;
    if (!city) return alert("Podaj nazwę miasta!");

    getCurrentWeather(city);
    getForecast(city);
});


function getCurrentWeather(city) {

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pl`;

    const xhr = new XMLHttpRequest();

    xhr.open("GET", url, true);

    xhr.onload = function () {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            console.log(data);
            displayCurrentWeather(data);
        } else {
            console.log("Błąd podczas pobierania bieżącej pogody.");
        }
    };

    xhr.send();
}


function displayCurrentWeather(data) {
    const div = document.getElementById("currentWeather");

    div.innerHTML = `
        <h3>Aktualna pogoda w ${data.name}</h3>
        <p>Temperatura: ${data.main.temp} °C</p>
        <p>Wilgotność: ${data.main.humidity}%</p>
        <p>Warunki: ${data.weather[0].description}</p>
        <hr>
    `;
}


function getForecast(city) {
    const url =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=pl`;

    fetch(url)
        .then(response => response.json())
        .then(
            data => {
                displayForecast(data);
                console.log(data);
            }
        )
        .catch(() => {
            document.getElementById("forecast").innerHTML =
                "Błąd podczas pobierania prognozy.";
        });
}

function displayForecast(data) {
    const div = document.getElementById("forecast");

    let html = "<h3>Prognoza 5-dniowa</h3>";

    data.list.forEach(entry => {
        html += `
            <p>
                <strong>${entry.dt_txt}</strong><br>
                Temp: ${entry.main.temp} °C<br>
                Warunki: ${entry.weather[0].description}
            </p>
        `;
    });

    div.innerHTML = html;
}
