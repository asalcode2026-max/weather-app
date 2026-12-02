console.log("به اپلیکیشن آب و هوا خوش آمدید!");
console.log("فایل html با موفقیت به جاوااسکریپت متصل شد.");

const currentWeather = {
    temperature: "18°",
    description: "باران ملایم",
    maxTemperature: "21° حداکثر",
    minTemperature: "17° حداقل"
};

const temperatureElement =
    document.querySelector("#temperature");


const descriptionElement =
    document.querySelector("#description");


const maxTemperatureElement =
    document.querySelector("#max-temperature");


const minTemperatureElement =
    document.querySelector("#min-temperature");




function displayWeather(weather) {
    temperatureElement.textContent =
        weather.temperature;
    descriptionElement.textContent =
        weather.description;
    maxTemperatureElement.textContent =
        weather.maxTemperature;
    minTemperatureElement.textContent =
        weather.minTemperature;
}
displayWeather(currentWeather);