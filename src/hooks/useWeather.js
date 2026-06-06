import { useState, useEffect } from 'react';
import axios from 'axios';

export const useWeather = (adm4Code) => {
  const [weatherData, setWeatherData] = useState(null);
  const [locationInfo, setLocationInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      const baseUrl = import.meta.env.VITE_BMKG_BASE_URL || 'https://api.bmkg.go.id/publik/prakiraan-cuaca';
      const response = await axios.get(`${baseUrl}?adm4=${adm4Code}`);
      
      if (response.data && response.data.data && response.data.data.length > 0) {
        const regionData = response.data.data[0];
        
        setLocationInfo({
          desa: regionData.lokasi.desa,
          kecamatan: regionData.lokasi.kecamatan,
          kotkab: regionData.lokasi.kotkab,
          provinsi: regionData.lokasi.provinsi
        });

        const flatWeather = regionData.cuaca.flat();
        setWeatherData(flatWeather);
      } else {
        throw new Error("Format data tidak sesuai dari API BMKG.");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Gagal menghubungi server BMKG.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (adm4Code) {
      fetchWeather();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adm4Code]);

  return { weatherData, locationInfo, loading, error, fetchWeather };
};
