// Cores base
export const colors = {
  primary: "#4A90E2",
  primaryDark: "#357ABD",
  background: "#F5F5F5",
  cardBackground: "#FFFFFF",
  text: "#333333",
  textSecondary: "#666666",
  textLight: "#999999",
  error: "#E74C3C",
  success: "#2ECC71",
  warning: "#F39C12",
  border: "#E0E0E0",
  shadow: "#000000",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const typography = {
  title: {
    fontSize: 28,
    fontWeight: "700" as const,
  },

  subtitle: {
    fontSize: 20,
    fontWeight: "600" as const,
  },

  body: {
    fontSize: 16,
    fontWeight: "400" as const,
  },

  caption: {
    fontSize: 14,
    fontWeight: "400" as const,
  },

  small: {
    fontSize: 12,
    fontWeight: "400" as const,
  },
};

// ─── Sistema de temas dinâmicos por clima ─────────────────────────────────────

import { WeatherData } from "@/types/weather";

export type WeatherTheme = {
  id: string;
  gradientColors: [string, string, string];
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
    gradientColors: ["#C05010", "#F59E0B", "#FCD34D"],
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
    gradientColors: ["#0F2040", "#1A3A6B", "#2563EB"],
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
    gradientColors: ["#1A2A4A", "#2563EB", "#93C5FD"],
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
    gradientColors: ["#1F2937", "#4B5563", "#9CA3AF"],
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
    gradientColors: ["#BAE6FD", "#E0F2FE", "#F0F9FF"],
    accentColor: "#0EA5E9",
    accentColorDark: "#0284C7",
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
    gradientColors: ["#64748B", "#94A3B8", "#CBD5E1"],
    accentColor: "#94A3B8",
    accentColorDark: "#64748B",
    textColor: "#FFFFFF",
    subtextColor: "rgba(255,255,255,0.65)",
    cardBackground: "#FFFFFF",
    pillBackground: "#F1F5F9",
    pillText: "#334155",
    statusBarStyle: "light-content",
    particleType: "none",
  },
};

export const DEFAULT_THEME = themes.partly_cloudy;

export function getWeatherTheme(weather: WeatherData | null): WeatherTheme {
  if (!weather?.weather[0]) return DEFAULT_THEME;
  const id = weather.weather[0].id;
  const isNight = weather.weather[0].icon.endsWith("n");
  if (id >= 200 && id < 300) return themes.thunderstorm;
  if (id >= 300 && id < 400) return themes.drizzle;
  if (id >= 500 && id < 600) return themes.rainy;
  if (id >= 600 && id < 700) return themes.snow;
  if (id >= 700 && id < 800) return themes.mist;
  if (id === 800) return isNight ? themes.clear_night : themes.sunny;
  if (id === 801 || id === 802) return themes.partly_cloudy;
  if (id >= 803) return themes.cloudy;
  return DEFAULT_THEME;
}

export function getWeatherEmoji(weather: WeatherData | null): string {
  if (!weather?.weather[0]) return "🌤️";
  const id = weather.weather[0].id;
  const isNight = weather.weather[0].icon.endsWith("n");
  if (id >= 200 && id < 300) return "⛈️";
  if (id >= 300 && id < 400) return "🌦️";
  if (id >= 500 && id < 600) return "🌧️";
  if (id >= 600 && id < 700) return "❄️";
  if (id >= 700 && id < 800) return "🌫️";
  if (id === 800) return isNight ? "🌙" : "☀️";
  if (id === 801 || id === 802) return "⛅";
  return "☁️";
}

export function getEmojiByWeatherId(id: number, icon: string): string {
  const isNight = icon?.endsWith("n");
  if (id >= 200 && id < 300) return "⛈️";
  if (id >= 300 && id < 400) return "🌦️";
  if (id >= 500 && id < 600) return "🌧️";
  if (id >= 600 && id < 700) return "❄️";
  if (id >= 700 && id < 800) return "🌫️";
  if (id === 800) return isNight ? "🌙" : "☀️";
  if (id === 801 || id === 802) return "⛅";
  return "☁️";
}
