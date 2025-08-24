import axios from 'axios';
import { WEATHER_API_KEY } from '@env';

const forecastEndPoint = params => 
  `https://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${params.cityName}&days=${params.days}&aqi=no&alerts=no`


const apiCall = async (endpoint) => {
  const options = {
    method: 'GET',
    url: endpoint
  }
  try {
    const response = await axios.request(options);
    return response.data;
  } catch (error) {
    console.log('error: ', error);
    return null;
  }
}

export const fetchWeatherForecast = params => {
  return apiCall(forecastEndPoint(params));
}
