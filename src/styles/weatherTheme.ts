import { WeatherData } from "@/types/weather";

export type WeatherTheme = {
  id: string;
  gradientColors: string[];
  accentColor: string;
  accentColorDark: string;
  textColor: string;
  subtextColor: string;
  cardBackground: string;
  pillBackground: string;
  pillText: string;
  statusBarStyle: "light-content" | "dark-content";
  particleType: "rain" | "snow" | "sun" | "clouds" | "storm" | "none";
};

const themes: Record<string, WeatherTheme> = {
  sunny: {
    id: "sunny",
    gradientColors: ["#FF6B00", "#F59E0B", "#FCD34D"],
    accentColor: "#F59E0B",
    accentColorDark: "#D97706",
    textColor: "#FFFFFF",
    subtextColor: "rgba(255,255,255,0.75)",
    cardBackground: "#FFFFFF",
    pillBackground: "#FFF7ED",
    pillText: "#92400E",
    statusBarStyle: "light-content",
    particleType: "sun",
  },

  clear_night: {
    id: "clear_night",
    gradientColors: ["#0F0C29", "#302B63", "#24243E"],
    accentColor: "#818CF8",
    accentColorDark: "#6366F1",
    textColor: "#FFFFFF",
    subtextColor: "rgba(255,255,255,0.65)",
    cardBackground: "#1E1B4B",
    pillBackground: "#312E81",
    pillText: "#C7D2FE",
    statusBarStyle: "light-content",
    particleType: "none",
  },

  rainy: {
    id: "rainy",
    gradientColors: ["#1A2A4A", "#2563EB", "#3B82F6"],
    accentColor: "#60A5FA",
    accentColorDark: "#2563EB",
    textColor: "#FFFFFF",
    subtextColor: "rgba(255,255,255,0.70)",
    cardBackground: "#FFFFFF",
    pillBackground: "#EFF6FF",
    pillText: "#1E40AF",
    statusBarStyle: "light-content",
    particleType: "rain",
  },

  drizzle: {
    id: "drizzle",
    gradientColors: ["#2C3E6B", "#3B82F6", "#93C5FD"],
    accentColor: "#93C5FD",
    accentColorDark: "#3B82F6",
    textColor: "#FFFFFF",
    subtextColor: "rgba(255,255,255,0.70)",
    cardBackground: "#FFFFFF",
    pillBackground: "#EFF6FF",
    pillText: "#1E40AF",
    statusBarStyle: "light-content",
    particleType: "rain",
  },

  thunderstorm: {
    id: "thunderstorm",
    gradientColors: ["#0F172A", "#1E293B", "#334155"],
    accentColor: "#FBBF24",
    accentColorDark: "#D97706",
    textColor: "#FFFFFF",
    subtextColor: "rgba(255,255,255,0.65)",
    cardBackground: "#1E293B",
    pillBackground: "#0F172A",
    pillText: "#FDE68A",
    statusBarStyle: "light-content",
    particleType: "storm",
  },

  cloudy: {
    id: "cloudy",
    gradientColors: ["#374151", "#6B7280", "#9CA3AF"],
    accentColor: "#9CA3AF",
    accentColorDark: "#6B7280",
    textColor: "#FFFFFF",
    subtextColor: "rgba(255,255,255,0.70)",
    cardBackground: "#FFFFFF",
    pillBackground: "#F3F4F6",
    pillText: "#374151",
    statusBarStyle: "light-content",
    particleType: "clouds",
  },

  partly_cloudy: {
    id: "partly_cloudy",
    gradientColors: ["#1A3A6B", "#2563EB", "#60A5FA"],
    accentColor: "#60A5FA",
    accentColorDark: "#2563EB",
    textColor: "#FFFFFF",
    subtextColor: "rgba(255,255,255,0.72)",
    cardBackground: "#FFFFFF",
    pillBackground: "#EFF6FF",
    pillText: "#1E40AF",
    statusBarStyle: "light-content",
    particleType: "none",
  },

  snow: {
    id: "snow",
    gradientColors: ["#E0E7FF", "#BAE6FD", "#F0F9FF"],
    accentColor: "#7DD3FC",
    accentColorDark: "#0EA5E9",
    textColor: "#0C4A6E",
    subtextColor: "rgba(12,74,110,0.65)",
    cardBackground: "#FFFFFF",
    pillBackground: "#F0F9FF",
    pillText: "#0C4A6E",
    statusBarStyle: "dark-content",
    particleType: "snow",
  },

  mist: {
    id: "mist",
    gradientColors: ["#94A3B8", "#CBD5E1", "#E2E8F0"],
    accentColor: "#94A3B8",
    accentColorDark: "#64748B",
    textColor: "#1E293B",
    subtextColor: "rgba(30,41,59,0.65)",
    cardBackground: "#FFFFFF",
    pillBackground: "#F1F5F9",
    pillText: "#334155",
    statusBarStyle: "dark-content",
    particleType: "none",
  },
};

export function getWeatherTheme(weather: WeatherData | null): WeatherTheme {
  if (!weather || !weather.weather[0]) return themes.partly_cloudy;

  const conditionId = weather.weather[0].id;
  const icon = weather.weather[0].icon;
  const isNight = icon.endsWith("n");

  // Thunderstorm: 200–232
  if (conditionId >= 200 && conditionId < 300) return themes.thunderstorm;

  // Drizzle: 300–321
  if (conditionId >= 300 && conditionId < 400) return themes.drizzle;

  // Rain: 500–531
  if (conditionId >= 500 && conditionId < 600) return themes.rainy;

  // Snow: 600–622
  if (conditionId >= 600 && conditionId < 700) return themes.snow;

  // Atmosphere (mist, fog, haze, etc.): 700–781
  if (conditionId >= 700 && conditionId < 800) return themes.mist;

  // Clear sky: 800
  if (conditionId === 800) {
    return isNight ? themes.clear_night : themes.sunny;
  }

  // Clouds: 801–804
  if (conditionId === 801 || conditionId === 802) return themes.partly_cloudy;
  if (conditionId >= 803) return themes.cloudy;

  return themes.partly_cloudy;
}

export function getWeatherEmoji(weather: WeatherData | null): string {
  if (!weather || !weather.weather[0]) return "🌤️";
  const id = weather.weather[0].id;
  const icon = weather.weather[0].icon;
  const isNight = icon.endsWith("n");

  if (id >= 200 && id < 300) return "⛈️";
  if (id >= 300 && id < 400) return "🌦️";
  if (id >= 500 && id < 600) return "🌧️";
  if (id >= 600 && id < 700) return "❄️";
  if (id >= 700 && id < 800) return "🌫️";
  if (id === 800) return isNight ? "🌙" : "☀️";
  if (id === 801 || id === 802) return "⛅";
  return "☁️";
}
