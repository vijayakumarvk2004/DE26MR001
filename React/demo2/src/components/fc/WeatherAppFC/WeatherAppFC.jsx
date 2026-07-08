import React, { useState } from "react";
 
function WeatherAppFC() {
  const [location, setLocation] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");
 
  const fetchWeather = () => {
    if (!location.trim()) {
      setError("Please enter a valid city name");
      return;
    }
    setError("");
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=38879a35a62c17c20ab8fd528346f8f4&units=metric`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.cod === 200) {
          setWeatherData(data);
        } else {
          setError(data.message);
          setWeatherData(null);
        }
      })
      .catch(() => {
        setError("Network error. Please try again.");
      });
  };
 
  return (
    <div style={{ backgroundColor: "lightseagreen", minHeight: "100vh", padding: "20px" }}>
      <div className="container col-md-5 mt-5 p-4 bg-white rounded shadow-lg">
        <h3 className="mb-4 text-center fw-bold">Weather App</h3>
 
        <div className="d-grid gap-3 mb-4">
          <input
            type="text"
            className="form-control form-control-lg border-2"
            placeholder="Enter city name..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button
            className="btn btn-primary btn-lg fw-bold"
            style={{ borderRadius: "8px" }}
            onClick={fetchWeather}
          >
            Weather Report
          </button>
        </div>
 
        {error && <div className="alert alert-danger text-center">{error}</div>}
 
        {weatherData && (
          <div className="card border-0 mt-2">
            <div className="card-body rounded shadow-sm" style={{ backgroundColor: "lightblue" }}>
              <h4 className="card-title text-center border-bottom pb-2 mb-3">
                {weatherData.name}, {weatherData.sys?.country}
              </h4>
              <div className="row text-center">
                <div className="col-6 mb-2">
                  <p className="small text-muted mb-0">Temperature</p>
                  <p className="h5">{Math.round(weatherData.main.temp)} °C</p>
                </div>
                <div className="col-6 mb-2">
                  <p className="small text-muted mb-0">Humidity</p>
                  <p className="h5">{weatherData.main.humidity}%</p>
                </div>
                <div className="col-6">
                  <p className="small text-muted mb-0">Conditions</p>
                  <p className="h5 text-capitalize">{weatherData.weather[0].description}</p>
                </div>
                <div className="col-6">
                  <p className="small text-muted mb-0">Wind Speed</p>
                  <p className="h5">{weatherData.wind.speed} m/s</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
 
export default WeatherAppFC;