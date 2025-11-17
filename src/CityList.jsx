
function CityList({ city, setCity }) {
    const cities = ["NewYork", "London", "Tokyo"];

  return (
    <div>
      <h2>Select a City</h2>
      <ul>
        {cities.map((cityName) => (
          <li key={cityName}>
            <button
              onClick={() => setCity(cityName)}
              style={{
                fontWeight: city === cityName ? "bold" : "normal"
              }}
            >
              {cityName}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CityList;