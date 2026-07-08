
const key = "b971690dcb67a845d17d56a9f9fe5e11";
const url = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const input = document.querySelector(".search input")
const btn = document.querySelector(".search button")
const icon = document.querySelector("#icon")
const display = document.querySelector(".weather")

//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}

async function checkWeather(city) {
    const resp = await fetch(url + city + `&appid=${key}`);
    var data = await resp.json();

    console.log(data);

    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + '°c';
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = data.main.humidity + '%';
    document.querySelector(".wind").innerHTML = data.wind.speed + 'Km/hr';

    if (resp == 404) {
        document.querySelector(".error").style.display = "block";
    } else {

        if (data.weather[0].main == 'clear') {
            icon.src = "https://cdn-icons-png.flaticon.com/512/3222/3222800.png";
        }
        else if(data.weather[0].main == 'clouds') {
            icon.src = "https://cdn-icons-png.flaticon.com/512/3222/3222800.png";
        }
        else if(data.weather[0].main == 'drizzle') {
            icon.src = "https://cdn-icons-png.flaticon.com/512/6142/6142570.png";
        }
        else if(data.weather[0].main == 'humidity') {
            icon.src = "https://cdn-icons-png.flaticon.com/512/5664/5664982.png";
        }
        else if(data.weather[0].main == 'mist') {
            icon.src = "https://cdn-icons-png.flaticon.com/512/2264/2264658.png";
        }
        else if(data.weather[0].main == 'rain') {
            icon.src = "https://cdn-icons-png.magnific.com/256/4724/4724094.png?semt=ais_white_label";
        }
        else if(data.weather[0].main == 'snow') {
            icon.src = "assets/snow.png";
        }
        else if(data.weather[0].main == 'wind') {
            icon.src = "assets/wind.png";
        }
        document.querySelector(".weather").style.display = "block";
        document. querySelector (" error"). style.display = "none"

    }

}
btn.addEventListener("click", () => {
    checkWeather(input.value);
})