import axios from "axios";
import { ForecastData, WeatherData, WeatherError } from "@/types/weather";

export type WeatherResult =
  | { success: true; data: WeatherData }
  | { success: false; error: string };

export type ForecastResult =
  | { success: true; data: ForecastData }
  | { success: false; error: string };

const API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    lang: "pt_br",
    units: "metric",
  },
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

const getErrorMessage = (statusCode: number): string => {
  switch (statusCode) {
    case 400:
      return "Requisição inválida.";
    case 401:
      return "Chave de acesso inválida.";
    case 404:
      return "Cidade não encontrada.";
    case 429:
      return "Servidor sobrecarregado. Tente novamente mais tarde.";
    case 500:
      return "Erro interno do servidor.";
    case 503:
      return "Servidor temporariamente indisponível.";
    default:
      return "Erro ao buscar clima. Tente novamente.";
  }
};

export const getCurrencyWeather = async (
  cityName: string,
): Promise<WeatherResult> => {
  try {
    const trimmed = cityName.trim();
    if (!trimmed)
      return {
        success: false,
        error: "O nome da cidade não pode estar vazio.",
      };
    const response = await api.get<WeatherData>("/weather", {
      params: { q: trimmed },
    });
    return { success: true, data: response.data };
  } catch (error) {
    if (axios.isAxiosError<WeatherError>(error)) {
      if (error.response)
        return {
          success: false,
          error: getErrorMessage(error.response.status),
        };
      if (error.request)
        return { success: false, error: "Sem conexão com o servidor." };
    }
    return { success: false, error: "Erro ao buscar dados do clima." };
  }
};

export const getCurrentWeatherByCoords = async (
  latitude: number,
  longitude: number,
): Promise<WeatherResult> => {
  try {
    const response = await api.get<WeatherData>("/weather", {
      params: { lat: latitude, lon: longitude },
    });
    return { success: true, data: response.data };
  } catch (error) {
    if (axios.isAxiosError<WeatherError>(error)) {
      if (error.response)
        return {
          success: false,
          error: getErrorMessage(error.response.status),
        };
      if (error.request)
        return { success: false, error: "Sem conexão com o servidor." };
    }
    return { success: false, error: "Erro ao buscar clima." };
  }
};

export const getForecastByCity = async (
  cityName: string,
): Promise<ForecastResult> => {
  try {
    const response = await api.get<ForecastData>("/forecast", {
      params: { q: cityName.trim(), cnt: 8 },
    });
    return { success: true, data: response.data };
  } catch (error) {
    if (axios.isAxiosError<WeatherError>(error)) {
      if (error.response)
        return {
          success: false,
          error: getErrorMessage(error.response.status),
        };
    }
    return { success: false, error: "Erro ao buscar previsão." };
  }
};

export const getWeatherIcon = (iconCode: string): string =>
  `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
