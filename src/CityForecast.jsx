import { useEffect, useState } from "react";
import { weatherData } from "./data";

function CityForecast({ city }) {
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    if (!city) {
      setForecast(null);
      return;
    }

    
    const data = weatherData[city];
    setForecast(data);
  }, [city]); 

  if (!city) {
    return <p>Please select a city to see the forecast.</p>;
  }

  if (!forecast) {
    return <p>Loading forecast...</p>;
  }

  return (
    <div>
      <h2>Forecast for {city}</h2>
      <p><strong>Summary:</strong> {forecast.summary}</p>
      <p><strong>Details:</strong> {forecast.details}</p>
    </div>
  );
}

export default CityForecast;