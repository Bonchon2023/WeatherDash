export interface WeatherData {
  current: CurrentWeather;
  forecast: ForecastData;
  aqi?: number;
  uvi?: number;
}

export interface CurrentWeather {
  name: string;
  coord: {
    lat: number;
    lon: number;
  };
  sys: {
    country: string;
  };
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
    deg: number;
  };
}

export interface ForecastData {
  list: Array<{
    dt: number;
    main: {
      temp: number;
    };
    weather: Array<{
      icon: string;
    }>;
  }>;
}

export interface WeatherParams {
  city?: string;
  lat?: number;
  lon?: number;
}
