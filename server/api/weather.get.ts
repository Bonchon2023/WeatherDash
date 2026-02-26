import type { WeatherData } from '../../types/weather';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const config = useRuntimeConfig();
  const apiKey = config.weatherApiKey;

  const city = query.city as string;
  let lat = query.lat as string;
  let lon = query.lon as string;

  if (!apiKey) {
    throw createError({ statusCode: 500, statusMessage: 'API Key is missing' });
  }

  try {
    let currentUrl = '';
    if (lat && lon) {
      currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    } else if (city) {
      currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    } else {
      throw createError({ statusCode: 400, statusMessage: 'City or Coordinates required' });
    }

    // 1. Fetch current weather first to guarantee we have lat/lon for the other APIs
    const current: any = await $fetch(currentUrl);

    // Update lat/lon from the current weather response (crucial if user searched by city)
    lat = current.coord.lat;
    lon = current.coord.lon;

    // 2. Fetch Forecast, Air Pollution, and UV Index in parallel
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    const aqiUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;
    const uviUrl = `https://api.openweathermap.org/data/2.5/uvi?lat=${lat}&lon=${lon}&appid=${apiKey}`;

    const [forecast, aqi, uvi] = await Promise.all([
      $fetch(forecastUrl).catch(() => null),
      $fetch(aqiUrl).catch(() => null),
      $fetch(uviUrl).catch(() => null)
    ]);

    return {
      current,
      forecast,
      aqi: (aqi as any)?.list?.[0]?.main?.aqi || null,
      uvi: (uvi as any)?.value || null
    } as WeatherData;

  } catch (error) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Sorry, city not found. Please check your spelling and try again.'
    });
  }
});