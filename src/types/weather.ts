export interface Main {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  humidity: number;
  pressure: number;
}

export interface Weather {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface Wind {
  speed: number;
  deg: number;
}

export interface WeatherData {
  name: string;
  main: Main;
  weather: Weather[];
  wind: Wind;
  dt: number;
  visibility?: number;

  timezone: number;

  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };

  cod: number;
}

export interface WeatherError {
  cod: string | number;
  message: string;
}

// Tipos de previsão horária
export interface ForecastItem {
  dt: number;
  main: Main;
  weather: Weather[];
  wind: Wind;
  dt_txt: string;
}

export interface ForecastData {
  list: ForecastItem[];
  city: {
    name: string;
    country: string;
  };
}

// Item salvo no histórico
export interface RecentCity {
  name: string;
  country: string;
  temp: number;
  weatherId: number;
  icon: string;
  description: string;
  searchedAt: number;
}
