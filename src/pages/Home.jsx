import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CalendarDays, ArrowRight } from 'lucide-react';
import WeatherCard from '../components/WeatherCard';
import Loader from '../components/Loader';
import ErrorAlert from '../components/ErrorAlert';
import { useWeather } from '../hooks/useWeather';

const Home = () => {
  const navigate = useNavigate();
  const adm4Code = '19.05.01.1002'; // Mentok, Bangka Barat
  const { weatherData, locationInfo, loading, error, fetchWeather } = useWeather(adm4Code);

  const handleGoToDetail = () => {
    if (weatherData && locationInfo) {
      // Mengirim data ke halaman Detail via React Router state
      navigate('/detail', { state: { weatherData, locationInfo } });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Prakiraan Cuaca
        </h1>
        {locationInfo && (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-200">
            <MapPin className="text-blue-500 w-5 h-5" />
            <span className="font-medium text-slate-700">
              {locationInfo.kecamatan}, {locationInfo.kotkab}
            </span>
          </div>
        )}
      </div>

      {loading ? (
        <Loader message="Memuat prakiraan cuaca terkini..." />
      ) : error ? (
        <ErrorAlert error={error} onRetry={fetchWeather} />
      ) : weatherData && weatherData.length > 0 ? (
        <div className="flex flex-col items-center">
          <div className="w-full max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-between mb-4 px-2">
              <h2 className="text-xl font-bold text-slate-800">Cuaca Saat Ini</h2>
              <span className="text-sm font-medium px-3 py-1 bg-green-100 text-green-700 rounded-full">Live</span>
            </div>
            
            {/* Tampilkan index array pertama (0) sebagai cuaca saat ini */}
            <WeatherCard data={weatherData[0]} isLarge={true} />
          </div>

          <button 
            onClick={handleGoToDetail}
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 hover:bg-blue-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            <CalendarDays className="w-5 h-5" />
            <span>Lihat Prakiraan 3 Hari Kedepan</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      ) : null}
    </div>
  );
};

export default Home;
