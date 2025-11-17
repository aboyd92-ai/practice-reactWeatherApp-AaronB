
import { useState, useRef } from "react";
import "./App.css";
import CityList from "./CityList.jsx";
import CityForecast from "./CityForecast.jsx";

function App() {
  const [city, setCity] = useState(null);

    const detailsRef = useRef(null);

  const handleScrollToDetails = () => {
    if (detailsRef.current) {
      detailsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="app">
      <h1>React Weather App</h1>

            <CityList city={city} setCity={setCity} />

            <button onClick={handleScrollToDetails} className="scroll-btn">
        Scroll to Weather Details
      </button>

            <div ref={detailsRef} className="details-section">
        <CityForecast city={city} />
      </div>
    </div>
  );
}

export default App;