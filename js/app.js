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

const currentWeatherIcon =
    document.querySelector("#current-weather-icon");

const loadingSpinner =
    document.querySelector("#loading-spinner");

const currentDateElement =
    document.querySelector("#current-date");

function displayCurrentDate() {
    const today = new Date();

    const formattedDate = new Intl.DateTimeFormat("fa-IR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Tehran"
    }).format(today);

    currentDateElement.textContent = formattedDate;
}
displayCurrentDate();
setInterval(displayCurrentDate, 60000);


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

const tehranForecast = [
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

const shirazForecast = [
    {
        day: "چهار شنبه",
        iconUrl: "pics/Cloud zap.svg",
        min: 14,
        max: 20
    },
    {
        day: "پنج شنبه",
        iconUrl: "pics/Sun cloud.svg",
        min: 6,
        max: 10
    },
    {
        day: "جمعه",
        iconUrl: "pics/Cloud little rain.svg",
        min: 14,
        max: 18
    },
    {
        day: "شنبه",
        iconUrl: "pics/Cloud angled rain.svg",
        min: 7,
        max: 14
    },
    {
        day: "یک شنبه",
        iconUrl: "pics/Sun cloud angled rain.svg",
        min: 9,
        max: 22
    },
    {
        day: "دوشنبه",
        iconUrl: "pics/Sun cloud mid rain.svg",
        min: 6,
        max: 15
    },
]

const forecastList =
    document.querySelector("#forecast-rows");

const citiesWeather = {
    tehran: {
        name: "تهران",
        latitude: 35.6892,
        longitude: 51.3890,
        forecast: tehranForecast
    },
    shiraz: {
        name: "شیراز",
        latitude: 29.5918,
        longitude: 52.5837,
        forecast: shirazForecast
    },
    shirvan: {
        name: "شیروان",
        latitude: 37.39669,
        longitude: 57.92952,
    },
    shirgah: {
        name: "شیرگاه",
        latitude: 36.30167,
        longitude: 52.88194,
    },
    shirod: {
        name: "شیرود",
        latitude: 36.84500,
        longitude: 50.78944,
    },
    alborz: {
        name: "البرز",
        latitude: 35.7942228,
        longitude: 50.9686704,
    }
};

function getWeatherUrl(city) {
    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=8&timezone=Asia/Tehran`

    return url;
}

const weatherDescriptions = {
    0: "آسمان صاف",
    1: "عمدتاً صاف",
    2: "نیمه ابری",
    3: "ابری",
    45: "مه آلود",
    48: "مه یخ زده",
    51: "نم نم باران",
    61: "باران ملایم",
    63: "باران متوسط",
    65: "باران شدید",
    71: "برف ملایم",
    80: "رگبار باران",
    95: "رعد و برق"
};
const weatherIcons = {
    0: "pics/Sun cloud.svg",
    1: "pics/Sun cloud.svg",
    2: "pics/Sun cloud mid rain.svg",
    3: "pics/Cloud zap.svg",
    45: "pics/Cloud mid rain.svg",
    48: "pics/Cloud mid rain.svg",
    51: "pics/Cloud little rain.svg",
    61: "pics/Cloud little rain.svg",
    63: "pics/Cloud mid rain.svg",
    65: "pics/Cloud angled rain.svg",
    71: "pics/Cloud mid rain.svg",
    73: "pics/cloud mid rain.svg",
    80: "pics/Cloud angled rain.svg",
    85: "pics/cloud mid rain,svg",
    95: "pics/Cloud zap.svg"
};

const nightWeatherIcons = {
    0: "pics/Moon cloud.svg",
    1: "pics/Moon cloud.svg",
    2: "pics/Moon cloud mid rain.svg",
    3: "pics/Moon cloud zap.svg",
    45: "pics/Moon cloud slow wind.svg",
    48: "pics/Moon cloud slow wind.svg",
    51: "pics/Moon cloud mid rain.svg",
    61: "pics/Moon cloud mid rain.svg",
    63: "pics/Moon cloud mid rain.svg",
    65: "pics/Moon cloud angled rain.svg",
    71: "pics/Moon cloud mid rain.svg",
    73: "pics/moon cloud mid rain.svg",
    80: "pics/Moon cloud angled rain.svg",
    85: "pics/moon cloud laistone.svg",
    95: "pics/Moon cloud zap.svg"
};

function getWeatherIcon(weatherCode) {
    const isNight =
        document.querySelector("body").classList.contains("night");

    if (isNight) {
        return nightWeatherIcons[weatherCode];
    } else {
        return weatherIcons[weatherCode];
    }
};



async function getWeather(city) {
    try {

        loadingSpinner.style.display = "flex";
        document.querySelector(".container-weather").classList.add("loading");

        const response = await fetch(getWeatherUrl(city));
        if (!response.ok) {
            throw new Error("دریافت اطلاعات هواشناسی ناموفق بود");
        }
        const data = await response.json();

        const forecastData = [];

        for (let i = 1; i < 8; i++) {
            forecastData.push({
                date: data.daily.time[i],
                weatherCode: data.daily.weather_code[i],
                maxTemperature: data.daily.temperature_2m_max[i],
                minTemperature: data.daily.temperature_2m_min[i]
            });
        }
        displayforecast(forecastData);
        console.log(forecastData);
        currentWeather.temperature = `${data.current.temperature_2m}°`;

        currentWeatherIcon.src =
            getWeatherIcon(data.current.weather_code);

        currentWeather.description =
            weatherDescriptions[data.current.weather_code] || "وضعیت نامشخص";

        currentWeather.maxTemperature =
            `${data.daily.temperature_2m_max[0]}° حداکثر`;

        currentWeather.minTemperature =
            `${data.daily.temperature_2m_min[0]}° حداقل`;
        displayWeather(currentWeather);

        console.log(data);
    } catch (error) {
        console.log("خطا در دریافت اطلاعات هواشناسی,error");
    } finally {
        loadingSpinner.style.display = "none";
        document.querySelector(".container-weather").classList.remove("loading");
    }
}
getWeather(citiesWeather.tehran);





function displayforecast(forecastData) {
    forecastList.innerHTML = "";

    for (const item of forecastData) {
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


        min.textContent = item.minTemperature + "°";
        max.textContent = item.maxTemperature + "°";
        const date = new Date(item.date + "T12:00:00");
        day.textContent = new
            Intl.DateTimeFormat("fa-IR",
                {
                    weekday: "long",
                    timeZone: "Asia/Tehran"
                }).format(date);
        icon.src = getWeatherIcon(item.weatherCode);

        mingroup.append(min, minLabel);
        maxgroup.append(max, maxLabel);

        row.append(day, icon, maxgroup, mingroup);
        forecastList.append(row);
    }
}


const citySearch =
    document.querySelector("#city-search");
citySearch.value = "";

const cityList =
    document.querySelector("#city-list");

const cityItems =
    document.querySelectorAll("#city-list li");

for (const cityItem of cityItems) {
    cityItem.addEventListener("click", function () {
        const selectedCity =
            citiesWeather[cityItem.dataset.city];
        console.log(selectedCity);
        getWeather(selectedCity);
        citySearch.value = selectedCity.name;
        document.querySelector(".container").classList.remove("menu-open");

        cityList.style.display = "none";

    });
}

citySearch.addEventListener("click", function () {
    cityList.style.display = "block";
    document.querySelector(".container").classList.add("menu-open");
});


// const now =new Date();
// const currentHour =now.getHours();

// const currentHour = Number(
//     new Intl.DateTimeFormat("en-US", {
//         timeZone: "Asia/Tehran",
//         hour: "2-digit",
//         hourCycle: "h23"
//     }).format(new Date())
// );

// setTheme(currentHour);

function setTheme(hour) {
    const bodyElement =
        document.querySelector("body");
    if (hour >= 6 && hour < 18) {
        bodyElement.classList.add("day");
        bodyElement.classList.remove("night");
    } else {
        bodyElement.classList.add("night");
        bodyElement.classList.remove("day");
    }
}

function updateTheme() {
    const currentHour = Number(
        new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Tehran",
            hour: "2-digit",
            hourCycle: "h23"
        }).format(new Date())
    );

    setTheme(currentHour);
    console.log(currentHour);
}

updateTheme();

setInterval(updateTheme, 60000);
