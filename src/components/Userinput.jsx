import React from "react";
import { Search, Cloud, Sun, CloudRain } from "lucide-react";

export  function Userinput({ locate, handlechange, handleclick }) {
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleclick();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600">
      {/* Floating weather icons background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Cloud className="absolute top-20 left-10 text-white/10 w-24 h-24 animate-float" />
        <Sun className="absolute top-40 right-20 text-yellow-200/20 w-32 h-32 animate-float-delayed" />
        <CloudRain className="absolute bottom-32 left-1/4 text-white/10 w-20 h-20 animate-float" />
      </div>

      {/* Main card */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-white/95 backdrop-blur-lg p-8 rounded-3xl shadow-2xl transform transition-all duration-300 hover:scale-105">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
              <Cloud className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Weather Forecast
            </h1>
            <p className="text-gray-500 mt-2 text-sm">
              Search for any city worldwide
            </p>
          </div>

          {/* Search container */}
          <div className="relative">
            <div className="flex items-center bg-gray-50 rounded-2xl shadow-inner overflow-hidden transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-400 focus-within:bg-white">
              <input
                className="flex-1 p-4 pl-5 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
                type="text"
                placeholder="Enter city name..."
                value={locate}
                onChange={handlechange}
                onKeyPress={handleKeyPress}
              />
              <button
                className="m-2 p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg"
                onClick={handleclick}
              >
                <Search className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Decorative element */}
          <div className="mt-6 flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-100"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-200"></div>
          </div>
        </div>

        {/* Bottom glow effect */}
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-3/4 h-12 bg-blue-500/30 blur-3xl rounded-full"></div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(10deg);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </div>
  );
}
