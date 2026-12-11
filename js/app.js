console.log("به اپلیکیشن آب و هوا خوش آمدید!");
console.log("فایل html با موفقیت به جاوااسکریپت متصل شد.");

const currentWeather = {
    temperature: "18°",
    description: "باران ملایم",
    maxTemperature: "21° حداکثر",
    minTemperature: "17° حداقل"
};

// const serverWeather ={
//     temperature: 25,
//     description: " ابری",
//     maxTemperature: 32,
//     minTemperature: 15
// };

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

const forecast = [
    {
        day: "چهار شنبه",
        iconUrl: "pics/Cloud little rain.svg",
        min: 11,
        max: 18
    },
    {
        day: "پنج شنبه",
        iconUrl: "pics/Cloud mid rain.svg",
        min: 10,
        max: 15
    },
    {
        day: "جمعه",
        iconUrl: "pics/Cloud zap.svg",
        min: 7,
        max: 12
    },
    {
        day: "شنبه",
        iconUrl: "pics/Cloud angled rain.svg",
        min: 5,
        max: 9
    },
    {
        day: "یک شنبه",
        iconUrl: "pics/Sun cloud mid rain.svg",
        min: 11,
        max: 14
    },
    {
        day: "دو شنبه",
        iconUrl: "pics/Sun cloud.svg",
        min: 17,
        max: 24
    },
]

const forecastList =
    document.querySelector("#forecast-list");




for (const item of forecast) {
    const row =
        document.createElement("div");
    row.classList.add("forecast-row")


    const day =
        document.createElement("span");

    const icon =
        document.createElement("img");

    const min =
        document.createElement("span");
    const mingroup =
        document.createElement("div");

    const maxgroup =
        document.createElement("div");

    const max =
        document.createElement("span");

    const minLabel =
        document.createElement("span");
    const maxLabel =
        document.createElement("span");


    minLabel.textContent = "حداقل";
    maxLabel.textContent = "حداکثر";


    min.textContent = item.min + "°";
    max.textContent = item.max + "°";
    day.textContent = item.day;
    icon.src = item.iconUrl;

    mingroup.append(min, minLabel);
    maxgroup.append(max, maxLabel);

    row.append(day, icon, maxgroup, mingroup);
    forecastList.append(row);
}

const citySearch =
    document.querySelector("#city-search");

const cityList =
    document.querySelector("#city-list");

citySearch.addEventListener("click", function () {
    cityList.style.display ="block";
});