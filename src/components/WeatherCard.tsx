import type { WeatherData } from "../types/weather";

interface Props {
  weather: WeatherData;
}

const WeatherCard = ({ weather }: Props) => {
  return (
    <div className="bg-white rounded-xl shadow-xl p-8 text-center">

      <h2 className="text-3xl font-bold">
        {weather.location.name}
      </h2>

      <p className="text-gray-500">
        {weather.location.country}
      </p>

      <img
        src={weather.current.condition.icon}
        className="mx-auto"
      />

      <h1 className="text-6xl font-bold my-4">
        {weather.current.temp_c}°C
      </h1>

      <p className="text-xl">
        {weather.current.condition.text}
      </p>

      <div className="grid grid-cols-3 gap-5 mt-8">

        <div>
          <h3 className="font-bold">
            Humidity
          </h3>

          <p>
            {weather.current.humidity}%
          </p>
        </div>

        <div>
          <h3 className="font-bold">
            Wind
          </h3>

          <p>
            {weather.current.wind_kph} km/h
          </p>
        </div>

        <div>
          <h3 className="font-bold">
            Feels Like
          </h3>

          <p>
            {weather.current.feelslike_c}°C
          </p>
        </div>

      </div>
    </div>
  );
};

export default WeatherCard;