async function getWeather() {

  const city = document.getElementById("cityInput").value;

  const apiKey = "4c00108649ccebb99cb82b88557dd900";

  const url =
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {

    const response = await fetch(url);

    const data = await response.json();

    document.getElementById("city").innerHTML = data.name;

    document.getElementById("temp").innerHTML =
      Math.round(data.main.temp) + "°C";

    document.getElementById("desc").innerHTML =
      data.weather[0].description;

  } catch (error) {

    alert("City not found");

  }
}
