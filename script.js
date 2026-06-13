const cityInput = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");

const cityName = document.querySelector("#cityName");
const temp = document.querySelector("#temp");
const desc = document.querySelector("#desc");

const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");

const weatherBox = document.querySelector("#weatherBox");

cityInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

const locationBtn = document.querySelector("#locationBtn");
let apikey = "519c2cbb7ac45a8389e0d11213e9cb35";

locationBtn.addEventListener("click", function () {
  navigator.geolocation.getCurrentPosition(
    async function (position) {
      let lat = position.coords.latitude;

      let lon = position.coords.longitude;
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apikey}&units=metric`;
          
      const response = await fetch(url);

      const data = await response.json();
			console.log(data);
      if (data.cod != 200) {
        alert("city not found");
        return;
      }

      cityName.textContent = data.name;

      temp.textContent = data.main.temp + "°C";

      desc.textContent = data.weather[0].description;

      humidity.textContent = data.main.humidity + "%";

      wind.textContent = data.wind.speed + " km/h";
      cityInput.value = "";
    },
    function (error) {
      alert("Location access denied");
      console.log(error);
    },
  );
});

searchBtn.addEventListener("click", async function (e) {
  temp.textContent = "";

  desc.textContent = "";

  humidity.textContent = "";

  wind.textContent = "";
  let value = cityInput.value;
  if (!value) {
    alert("enter the city");
    return;
  }
  let city = value.trim();

  const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;


  const response = await fetch(url);
  const data = await response.json();

  if (data.cod != 200) {
    alert("city not found");
    return;
  }
	if(data.weather[0].main === "Clouds"){
    document.body.style.background =
    "gray";
}
if(data.weather[0].main === "Rain"){
    document.body.style.background =
    "blue";
}
if(data.weather[0].main === "Clear"){
    document.body.style.background =
    "orange";
}

  cityName.textContent = data.name;

  temp.textContent = data.main.temp + "°C";

  desc.textContent = data.weather[0].description;

  humidity.textContent = data.main.humidity + "%";

  wind.textContent = data.wind.speed + " km/h";
  cityInput.value = "";
});
