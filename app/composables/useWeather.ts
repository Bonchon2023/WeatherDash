import { useState } from 'nuxt/app';
import type { WeatherData, WeatherParams } from '../../types/weather';

export const useWeather = () => {
  const weatherData = useState<WeatherData | null>('weatherData', () => null);
  const isLoading = useState<boolean>('isLoading', () => false);
  const errorMessage = useState<string>('errorMessage', () => '');
  const savedCities = useState<string[]>('savedCities', () => []);

  const loadSavedCities = () => {
    if (process.client) {
      try {
        const cities = localStorage.getItem('savedCities');
        if (cities) savedCities.value = JSON.parse(cities);
      } catch (error) {
        console.error('Error loading saved cities:', error);
      }
    }
  };

  const fetchWeather = async (params: WeatherParams) => {
    isLoading.value = true;
    errorMessage.value = '';

    try {
      const data = await $fetch<WeatherData>('/api/weather', { params });
      weatherData.value = data;
    } catch (error: any) {
      errorMessage.value = error.data?.statusMessage || error.statusMessage || error.message || 'An unexpected error occurred.';
      weatherData.value = null;
    } finally {
      isLoading.value = false;
    }
  };

  const saveCity = (city: string) => {
    if (!savedCities.value.includes(city)) {
      savedCities.value.push(city);
      if (process.client) {
        try {
          localStorage.setItem('savedCities', JSON.stringify(savedCities.value));
        } catch (error) {
          console.error('Error saving city:', error);
        }
      }
    }
  };

  return { weatherData, isLoading, errorMessage, fetchWeather, savedCities, loadSavedCities, saveCity };
};