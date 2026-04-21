import { useState } from "react";
import snow from "./assets/snow.mp4";
import cloud from "./assets/cloud.mp4";
import sun from "./assets/sun.mp4";


function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState(null);
  // Videyo pa defo (Lapli)
  const [bgVideo, setBgVideo] = useState("https://www.w3schools.com/howto/rain.mp4");

  const API_KEY = import.meta.env.VITE_API_KEY;

  // Lojik Switch pou chanje videyo selon kondisyon an
  const handleVideoChange = (condition) => {
    const text = condition.toLowerCase();
    
    switch (true) {
      case text.includes("sun") || text.includes("clear"):
        setBgVideo(sun);
        break;
      case text.includes("cloud") || text.includes("overcast") || text.includes("mist") || text.includes("fog"):
        setBgVideo(cloud);
        break;
      case text.includes("rain") || text.includes("drizzle") || text.includes("patchy"):
        setBgVideo("https://www.w3schools.com/howto/rain.mp4");
        break;
      case text.includes("snow") || text.includes("ice") || text.includes("blizzard"):
        setBgVideo(snow);
        break;
      default:
        setBgVideo("https://www.w3schools.com/howto/rain.mp4");
    }
  };

  const getWeather = async () => {
    if (!search) return;

    try {
      setError(null);
      
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${search}&days=5&aqi=no`
      );

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeatherData(data);
      handleVideoChange(data.current.condition.text);

    } catch (error) {
      console.error("Error fetching weather:", error);
      setWeatherData(null);
      setError("Please type the city name correctly.");
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden font-sans text-white">
      
      {/* Background Video Layer */}
      <video
        key={bgVideo}
        className="absolute top-0 left-0 w-full h-full object-cover z-0 transition-opacity duration-1000"
        src={bgVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay & Content Container */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/40 z-10 flex flex-col items-center pt-10 px-4 overflow-y-auto">
        
        <div className="relative z-20 w-full max-w-md flex flex-col items-center pb-12">

          {/* 1. Search Bar */}
          <div className="w-full flex bg-white/20 backdrop-blur-md rounded-full shadow-lg border border-white/30 overflow-hidden mb-8 transition-all focus-within:bg-white/30">
            <input
              type="text"
              placeholder="Search city..."
              className="w-full bg-transparent px-6 py-3 text-white placeholder-white/70 outline-none text-lg"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && getWeather()}
            />
            <button
              onClick={getWeather}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 transition-colors border-l border-white/20 font-medium"
            >
              Search
            </button>
          </div>

          {/* 2. Error Message */}
          {error && (
            <div className="mb-6 bg-red-500/20 border border-red-500/40 text-red-200 px-4 py-2 rounded-xl backdrop-blur-sm">
              {error}
            </div>
          )}

          {/* 3. Main Weather View */}
          {!weatherData ? (
            <div className="flex flex-col items-center justify-center mt-20 text-center">
              <h1 className="text-3xl font-light opacity-80">Welcome to WeatherApp</h1>
              <p className="mt-2 font-extralight opacity-60">Enter a city to start</p>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center animate-in fade-in duration-700">
              
              {/* Header Info */}
              <h2 className="text-4xl font-semibold tracking-tight drop-shadow-md">
                {weatherData.location?.name}
              </h2>
              <p className="text-xl opacity-80 font-light mt-1">
                {weatherData.current?.condition?.text}
              </p>

              {/* Big Temp Display */}
              <div className="flex items-center mt-4 mb-8">
                <h1 className="text-8xl font-thin tracking-tighter drop-shadow-2xl">
                  {Math.round(weatherData.current?.temp_f)}°
                </h1>
              </div>

              {/* Today's Details Grid */}
              <div className="w-full bg-white/10 backdrop-blur-xl rounded-3xl p-6 grid grid-cols-2 gap-4 border border-white/20 shadow-xl mb-6">
                <div className="flex flex-col items-center border-r border-white/10">
                  <span className="text-white/50 text-xs uppercase font-bold tracking-widest mb-1">Humidity</span>
                  <span className="text-2xl font-medium">{weatherData.current?.humidity}%</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-white/50 text-xs uppercase font-bold tracking-widest mb-1">Wind</span>
                  <span className="text-2xl font-medium">{Math.round(weatherData.current?.wind_mph)} mph</span>
                </div>
              </div>

              {/* 4. 5-Day Forecast (iPhone Style) */}
              <div className="w-full bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-xl">
                <h3 className="text-white/50 text-xs uppercase font-bold tracking-widest mb-4 flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" />
                  </svg>
                  5-Day Forecast
                </h3>
                
                <div className="flex flex-col gap-5">
                  {weatherData.forecast.forecastday.map((day, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="w-16 font-medium">
                        {index === 0 ? "Today" : new Date(day.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short' })}
                      </span>
                      <img 
                        src={day.day.condition.icon} 
                        alt="icon" 
                        className="w-10 h-10"
                      />
                      <div className="flex gap-3 w-20 justify-end">
                        <span className="font-semibold">{Math.round(day.day.maxtemp_f)}°</span>
                        <span className="opacity-40">{Math.round(day.day.mintemp_f)}°</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* Footer */}
          <footer className="mt-12 opacity-30 text-[10px] uppercase tracking-[0.2em]">
            © 2026 Jerry Innocent • Project Portfolio
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;