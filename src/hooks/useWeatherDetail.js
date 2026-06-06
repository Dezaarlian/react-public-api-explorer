import { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const useWeatherDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [weatherData, setWeatherData] = useState([]);
  const [locationInfo, setLocationInfo] = useState(null);

  useEffect(() => {
    if (location.state && location.state.weatherData) {
      setWeatherData(location.state.weatherData);
      setLocationInfo(location.state.locationInfo);
    } else {
      navigate('/');
    }
  }, [location, navigate]);

  const { groupedData, dates } = useMemo(() => {
    if (!weatherData.length) return { groupedData: {}, dates: [] };

    const grouped = weatherData.reduce((acc, curr) => {
      const dateStr = curr.utc_datetime.split(' ')[0];
      if (!acc[dateStr]) {
        acc[dateStr] = [];
      }
      acc[dateStr].push(curr);
      return acc;
    }, {});

    return { groupedData: grouped, dates: Object.keys(grouped) };
  }, [weatherData]);

  return { weatherData, locationInfo, groupedData, dates, navigate };
};
