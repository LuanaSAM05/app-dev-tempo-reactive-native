import { RecentCity, WeatherData } from "@/types/weather";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "@devtempo:recent_cities";
const MAX_RECENTS = 5;

export const useRecentCities = () => {
  const [recentCities, setRecentCities] = useState<RecentCity[]>([]);

  useEffect(() => {
    loadRecents();
  }, []);

  const loadRecents = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) setRecentCities(JSON.parse(raw));
    } catch {}
  };

  const saveCity = useCallback(async (weather: WeatherData) => {
    try {
      const newEntry: RecentCity = {
        name: weather.name,
        country: weather.sys.country,
        temp: Math.round(weather.main.temp),
        weatherId: weather.weather[0]?.id ?? 800,
        icon: weather.weather[0]?.icon ?? "01d",
        description: weather.weather[0]?.description ?? "",
        searchedAt: Date.now(),
      };
      setRecentCities((prev) => {
        const filtered = prev.filter(
          (c) => c.name.toLowerCase() !== newEntry.name.toLowerCase(),
        );
        const updated = [newEntry, ...filtered].slice(0, MAX_RECENTS);
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated)).catch(
          () => {},
        );
        return updated;
      });
    } catch {}
  }, []);

  const clearRecents = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setRecentCities([]);
    } catch {}
  }, []);

  return { recentCities, saveCity, clearRecents };
};
