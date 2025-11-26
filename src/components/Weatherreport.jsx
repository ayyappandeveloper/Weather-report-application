import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  MapPin, 
  Thermometer, 
  Wind, 
  Compass, 
  Droplets, 
  Eye,
  Gauge,
  ArrowLeft,
  Loader2,
  Cloud,
  Sun
} from "lucide-react";

export function Weatherreport({ isvalue, setlocate }) {
  const [weather, setweather] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${isvalue}&appid=4ecf0fe03da1d3d8529ada16a9130658&units=metric`
    )
      .then((res) => res.json())
      .then((data) => {
        setweather(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [isvalue]);

  function backtohome() {
    navigate("/");
    setlocate("");
  }

  const getWeatherGradient = () => {
    if (!weather?.weather?.[0]?.main) return "from-blue-400 to-blue-600";
    
    const condition = weather.weather[0].main.toLowerCase();
    if (condition.includes("clear")) return "from-amber-400 via-orange-400 to-red-400";
    if (condition.includes("cloud")) return "from-gray-400 via-gray-500 to-gray-600";
    if (condition.includes("rain")) return "from-blue-500 via-blue-600 to-indigo-700";
    if (condition.includes("snow")) return "from-blue-200 via-blue-300 to-blue-400";
    if (condition.includes("thunder")) return "from-purple-500 via-purple-700 to-indigo-900";
    return "from-blue-400 to-blue-600";
  };

  return (
    <div className={`flex justify-center items-center min-h-screen p-4 bg-gradient-to-br ${getWeatherGradient()} transition-all duration-1000`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Cloud className="absolute top-10 left-10 text-white/10 w-32 h-32 animate-float" />
        <Sun className="absolute bottom-20 right-20 text-white/10 w-40 h-40 animate-float-delayed" />
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        {/* Back button */}
        <button
          onClick={backtohome}
          className="mb-4 flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-xl hover:bg-white/30 transition-all duration-300 shadow-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Search
        </button>

        {/* Main card */}
        <div className="bg-white/95 backdrop-blur-xl shadow-2xl rounded-3xl p-8 transform transition-all duration-500">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
              <p className="text-gray-600 text-lg">Fetching weather data...</p>
            </div>
          ) : weather && weather.cod === 200 ? (
            <>
              {/* Header Section */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-2 text-gray-600 mb-2">
                  <MapPin className="w-5 h-5" />
                  <p className="text-lg">
                    {weather.name}, {weather.sys?.country}
                  </p>
                </div>
                <h1 className="text-5xl font-bold text-gray-800 mb-2">
                  {Math.round(weather.main?.temp)}°C
                </h1>
                <p className="text-xl text-gray-600 capitalize">
                  {weather.weather?.[0]?.description}
                </p>
              </div>

              {/* Weather Icon */}
              {weather.weather?.[0]?.icon && (
                <div className="flex justify-center mb-8">
                  <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-4 rounded-3xl shadow-lg">
                    <img
                      src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                      alt="weather icon"
                      className="w-32 h-32"
                    />
                  </div>
                </div>
              )}

              {/* Weather Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Feels Like */}
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer className="w-5 h-5 text-orange-600" />
                    <p className="text-sm text-gray-600 font-medium">Feels Like</p>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">
                    {Math.round(weather.main?.feels_like)}°C
                  </p>
                </div>

                {/* Humidity */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets className="w-5 h-5 text-blue-600" />
                    <p className="text-sm text-gray-600 font-medium">Humidity</p>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">
                    {weather.main?.humidity}%
                  </p>
                </div>

                {/* Wind Speed */}
                <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <Wind className="w-5 h-5 text-teal-600" />
                    <p className="text-sm text-gray-600 font-medium">Wind Speed</p>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">
                    {weather.wind?.speed} m/s
                  </p>
                </div>

                {/* Wind Direction */}
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <Compass className="w-5 h-5 text-purple-600" />
                    <p className="text-sm text-gray-600 font-medium">Direction</p>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">
                    {weather.wind?.deg}°
                  </p>
                </div>

                {/* Pressure */}
                <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <Gauge className="w-5 h-5 text-indigo-600" />
                    <p className="text-sm text-gray-600 font-medium">Pressure</p>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">
                    {weather.main?.pressure} hPa
                  </p>
                </div>

                {/* Visibility */}
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="w-5 h-5 text-emerald-600" />
                    <p className="text-sm text-gray-600 font-medium">Visibility</p>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">
                    {(weather.visibility / 1000).toFixed(1)} km
                  </p>
                </div>
              </div>

              {/* Min/Max Temperature */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-2xl shadow-md">
                <div className="flex justify-around items-center">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">Min Temp</p>
                    <p className="text-xl font-bold text-blue-600">
                      {Math.round(weather.main?.temp_min)}°C
                    </p>
                  </div>
                  <div className="w-px h-12 bg-gray-300"></div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">Max Temp</p>
                    <p className="text-xl font-bold text-red-600">
                      {Math.round(weather.main?.temp_max)}°C
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-red-600 font-semibold mb-2">
                City not found!
              </p>
              <p className="text-gray-600">Please try searching for another city.</p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(10deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}