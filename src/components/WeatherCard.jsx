import React from 'react';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import { Cloud, CloudRain, Sun, CloudLightning, CloudDrizzle, Droplets, Wind, Thermometer } from 'lucide-react';

const getWeatherIcon = (weatherDesc, className = "w-16 h-16") => {
  const desc = weatherDesc?.toLowerCase() || '';
  if (desc.includes('hujan') && desc.includes('petir')) return <CloudLightning className={`${className} text-slate-600 drop-shadow-md`} />;
  if (desc.includes('hujan lebat')) return <CloudRain className={`${className} text-blue-600 drop-shadow-md`} />;
  if (desc.includes('hujan')) return <CloudDrizzle className={`${className} text-blue-400 drop-shadow-md`} />;
  if (desc.includes('berawan')) return <Cloud className={`${className} text-slate-400 drop-shadow-md`} />;
  if (desc.includes('cerah')) return <Sun className={`${className} text-yellow-400 drop-shadow-md`} />;
  return <Cloud className={`${className} text-blue-300 drop-shadow-md`} />;
};

const WeatherCard = ({ data, isLarge = false }) => {
  if (!data) return null;

  // BMKG date format is like "2026-05-10 16:00:00" in local_datetime
  // Or "2026-05-10T09:00:00Z" in datetime
  const dateObj = data.local_datetime ? new Date(data.local_datetime.replace(' ', 'T')) : parseISO(data.datetime);
  
  return (
    <div className={`bg-white rounded-3xl shadow-sm border border-slate-100 p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative overflow-hidden group ${isLarge ? 'md:p-10' : ''}`}>
      {/* Decorative background blur */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="mb-1 text-slate-500 font-medium text-sm tracking-wide uppercase">
        {format(dateObj, "EEEE, d MMM yyyy", { locale: id })}
      </div>
      <div className="text-2xl font-bold text-slate-800 mb-6">
        {format(dateObj, "HH:mm", { locale: id })} <span className="text-sm font-normal text-slate-500">WIB</span>
      </div>
      
      <div className="mb-4 relative">
        <div className="absolute inset-0 bg-blue-100/50 rounded-full blur-xl scale-150"></div>
        {getWeatherIcon(data.weather_desc, isLarge ? "w-24 h-24 relative z-10" : "w-16 h-16 relative z-10")}
      </div>
      
      <h3 className={`font-bold text-slate-800 capitalize mb-6 ${isLarge ? 'text-3xl' : 'text-xl'}`}>
        {data.weather_desc}
      </h3>
      
      <div className="grid grid-cols-3 gap-4 w-full pt-6 border-t border-slate-100">
        <div className="flex flex-col items-center p-2 rounded-xl bg-slate-50">
          <Thermometer className="w-5 h-5 text-orange-500 mb-2" />
          <span className="text-base font-bold text-slate-800">{data.t}°C</span>
          <span className="text-xs text-slate-500 mt-1">Suhu</span>
        </div>
        <div className="flex flex-col items-center p-2 rounded-xl bg-slate-50">
          <Droplets className="w-5 h-5 text-blue-500 mb-2" />
          <span className="text-base font-bold text-slate-800">{data.hu}%</span>
          <span className="text-xs text-slate-500 mt-1">Kelembapan</span>
        </div>
        <div className="flex flex-col items-center p-2 rounded-xl bg-slate-50">
          <Wind className="w-5 h-5 text-teal-500 mb-2" />
          <span className="text-base font-bold text-slate-800">{data.ws} <span className="text-xs font-normal">km/h</span></span>
          <span className="text-xs text-slate-500 mt-1">Angin</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
