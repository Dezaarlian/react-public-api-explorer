import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, CalendarDays } from 'lucide-react';
import WeatherCard from '../components/WeatherCard';

const Detail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [weatherData, setWeatherData] = useState([]);
  const [locationInfo, setLocationInfo] = useState(null);

  useEffect(() => {
    // Menerima data dari React Router state
    if (location.state && location.state.weatherData) {
      setWeatherData(location.state.weatherData);
      setLocationInfo(location.state.locationInfo);
    } else {
      // Jika diakses langsung tanpa state, redirect ke home
      navigate('/');
    }
  }, [location, navigate]);

  if (!weatherData.length) {
    return null; // Akan diarahkan ke home oleh useEffect
  }

  // Kelompokkan data berdasarkan hari (tanggal)
  const groupedData = weatherData.reduce((acc, curr) => {
    // Mengambil tanggal YYYY-MM-DD dari utc_datetime ("2026-05-10 09:00:00")
    const dateStr = curr.utc_datetime.split(' ')[0];
    if (!acc[dateStr]) {
      acc[dateStr] = [];
    }
    acc[dateStr].push(curr);
    return acc;
  }, {});

  const dates = Object.keys(groupedData);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <button 
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 font-medium transition-colors w-fit group bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Beranda
        </button>

        {locationInfo && (
          <div className="flex items-center gap-2 text-slate-600 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
            <MapPin className="w-5 h-5 text-red-500" />
            <span className="font-semibold">{locationInfo.kecamatan}, {locationInfo.provinsi}</span>
          </div>
        )}
      </div>

      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight flex items-center justify-center gap-3">
          <CalendarDays className="w-8 h-8 text-blue-500" />
          Prakiraan 3 Hari Kedepan
        </h1>
        <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
          Pantau perubahan cuaca setiap 3 jam untuk merencanakan aktivitas Anda dengan lebih baik.
        </p>
      </div>

      <div className="space-y-12">
        {dates.map((date, index) => {
          // Format judul tanggal: "Minggu, 10 Mei 2026"
          const dateObj = new Date(date);
          const formattedDateTitle = new Intl.DateTimeFormat('id-ID', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          }).format(dateObj);

          return (
            <div key={date} className="bg-slate-50/50 rounded-3xl p-6 md:p-8 border border-slate-100">
              <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2 border-b border-slate-200 pb-3">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">
                  {index + 1}
                </span>
                {formattedDateTitle}
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {groupedData[date].map((item, idx) => (
                  <WeatherCard key={`${date}-${idx}`} data={item} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Detail;
