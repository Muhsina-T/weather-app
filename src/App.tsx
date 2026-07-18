import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import type { WeatherData } from "./types/weather";

function App() {
  const [city, setCity] = useState("London");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  // Replace with your WeatherAPI.com API key
  const API_KEY = "2503b172e4da4cab89e62135261807";

  const searchWeather = async () => {
    if (!city) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
      );

      const data = await response.json();

      setWeather(data);
    } catch (error) {
      console.log(error);
      alert("Unable to fetch weather.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-500 to-beige-700 flex justify-center items-center">

      <div className="w-full max-w-md">

        <SearchBar
          city={city}
          setCity={setCity}
          searchWeather={searchWeather}
        />

        {loading && (
          <h2 className="text-white text-center">
            Loading...
          </h2>
        )}

        {weather && <WeatherCard weather={weather} />}

      </div>

    </div>
  );
}

export default App;