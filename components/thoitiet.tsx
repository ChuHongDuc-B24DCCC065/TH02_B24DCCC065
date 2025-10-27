import React, { useEffect, useState } from "react";
import axios from "axios";
import type { Weather } from "../types/tht";
import { getWeatherApi } from "../sever/api";

const ThoiTiet: React.FC = () => {
  const [city, setCity] = useState<string>("Hanoi");
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchWeather = async () => {
      if (!city.trim()) return;
      
      setLoading(true);
      try {
        const apiUrl = getWeatherApi(city); 
        const response = await axios.get(apiUrl);
        const data = response.data;
        
        if (data.current_condition && data.current_condition[0]) {
          const weatherData = data.current_condition[0];
          setWeather({
            temp_C: weatherData.temp_C,
            humidity: weatherData.humidity,
            lang_vi: weatherData.lang_vi,
            weatherDesc: weatherData.weatherDesc
          });
        } else {
          setWeather(null);
        }
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu thời tiết:", error);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedCity = city.trim();
    if (trimmedCity) {
      setCity(trimmedCity);
    }
  };

  return (
    <div>
      <h2>Tra cứu thời tiết</h2>
      
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Nhập tên thành phố..."
          className="city-input"
        />
        <button type="submit">Tìm kiếm</button>
      </form>

      {loading && <p>Đang tải...</p>}
      
      {weather ? (
        <div className="weather-info">
          <h3>Thời tiết tại {city}</h3>
          <p>Nhiệt độ: {weather.temp_C}°C</p>
          <p>Độ ẩm: {weather.humidity}%</p>
          <p>Tình trạng: {weather.weatherDesc[0]?.value}</p>
        </div>
      ) : (
        !loading && <p>Không tìm thấy thông tin thời tiết cho thành phố này.</p>
      )}
    </div>
  );
};

export default ThoiTiet;