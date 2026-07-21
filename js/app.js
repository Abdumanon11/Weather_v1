const cityInput = document.querySelector(".search-box input");
const searchBtn = document.querySelector(".search-box button");

const cityName = document.querySelector(".city-name");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");

const humidity = document.querySelectorAll(".info-item span")[0];
const wind = document.querySelectorAll(".info-item span")[1];
const feels = document.querySelectorAll(".info-item span")[2];

const weatherIcon = document.querySelector(".weather-icon img")
const loader = document.querySelector(".loader");

const API_KEY = "a36d7fe46fb01a9ee8f24365f1baec90"

async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ru`
    loader.classList.remove("hidden")
    searchBtn.disabled = true;
let response;
try {
    response = await fetch(url);
} catch (error) {
    cityInput.value = "";
    cityInput.focus();
    loader.classList.add("hidden");
    searchBtn.disabled = false;
    cityName.textContent = "Нет соединения";
    description.textContent = "Проверьте интернет";
    return;
}
const data = await response.json();
loader.classList.add("hidden")
    searchBtn.disabled = false;
    if(data.cod !== 200){
        const data = await response.json();
        
        cityName.textContent = "Город не найден";
        temperature.textContent = "--°C";
        description.textContent = "Пробуйте ещё раз";

        humidity.textContent = "--";
        wind.textContent = "--";
        feels.textContent = "--";

        weatherIcon.src = "images/cloudy.svg";

        cityInput.value = "";
      
        return;
    }
    localStorage.setItem("lastCity", city);

    cityName.textContent = data.name;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    description.textContent = data.weather[0].description;
    humidity.textContent = `${data.main.humidity}%`;
    wind.textContent = `${data.wind.speed}м/с`
    feels.textContent = `${Math.round(data.main.feels_like)}°C`

    const icon = data.weather[0].icon;
    console.log(icon);
    if(
        icon === "01d"||
        icon === "01n"
    ){
        weatherIcon.src = "images/clear-day.svg"; 
    }else if(
        icon === "02d" ||
        icon === "02n" ||
        icon === "03d" ||
        icon === "03n" ||
        icon === "04d" ||
        icon === "04n"
    ){
        weatherIcon.src = "images/cloudy.svg";
    }else if(
        icon === "09d" ||
        icon === "09n" ||
        icon === "10d" ||
        icon === "10n"
    ){
        weatherIcon.src = "images/rain.svg";
    }else if(
        icon === "11d"||
        icon === "11n"

    ){
        weatherIcon.src = "images/thunderstorms.svg"
    }else if (
        icon === "13d" ||
        icon === "13n"
    ){
        weatherIcon.src = "images/snow.svg";
    }else if(
        icon === "50d" ||
        icon === "50n"
    ){
        weatherIcon.src = "images/smoke.svg";
    }
    cityInput.value = "";
    cityInput.focus();
}

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city !== "") {
        getWeather(city);
    }
});

cityInput.addEventListener("keydown", (e) =>{
    if (e.key === "Enter") {
        const city = cityInput.value.trim();
        if(city !== ""){
            getWeather(city)
            cityInput.value = "";
            cityInput.focus();
        }
        
    }
})
const lastCity = localStorage.getItem("lastCity");

if (lastCity) {
    getWeather(lastCity);
} else {
    getWeather("Samarkand");
}
