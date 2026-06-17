import WeatherCard from "@/components/WeatherCard";
import WeatherParticles from "@/components/WeatherParticles";
import { useRecentCities } from "@/hooks/useRecentCities";
import {
  getCurrencyWeather,
  getForecastByCity,
} from "@/services/weatherService";
import { DEFAULT_THEME, getWeatherTheme } from "@/styles/colors";
import { ForecastItem, WeatherData } from "@/types/weather";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Details() {
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [prevGradient, setPrevGradient] = useState(
    DEFAULT_THEME.gradientColors,
  );
  const [nextGradient, setNextGradient] = useState(
    DEFAULT_THEME.gradientColors,
  );

  const router = useRouter();
  const { cityName } = useLocalSearchParams<{ cityName: string }>();
  const { saveCity } = useRecentCities();
  const theme = getWeatherTheme(weatherData);

  useEffect(() => {
    if (cityName) fetchAll();
  }, [cityName]);

  useEffect(() => {
    if (!weatherData) return;
    const newGradient = getWeatherTheme(weatherData).gradientColors;
    setPrevGradient(nextGradient);
    setNextGradient(newGradient);
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 900,
      useNativeDriver: true,
    }).start();
  }, [weatherData]);

  const fetchAll = async () => {
    try {
      setLoading(true);
      setError(null);
      const [weatherResult, forecastResult] = await Promise.all([
        getCurrencyWeather(cityName as string),
        getForecastByCity(cityName as string),
      ]);
      if (weatherResult.success) {
        setWeatherData(weatherResult.data);
        saveCity(weatherResult.data);
      } else {
        setError(weatherResult.error);
      }
      if (forecastResult.success) {
        setForecast(forecastResult.data.list.slice(1, 8));
      }
    } catch {
      setError("Erro ao buscar dados do clima.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.flex}>
      <StatusBar barStyle={theme.statusBarStyle} />

      <LinearGradient
        colors={prevGradient}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: fadeAnim }]}>
        <LinearGradient
          colors={nextGradient}
          start={{ x: 0.1, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <WeatherParticles type={theme.particleType} />

      <SafeAreaView style={styles.flex}>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={[styles.backText, { color: theme.subtextColor }]}>
              ← Voltar
            </Text>
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.textColor }]}>
              Clima Atual
            </Text>
            <Text style={[styles.subtitle, { color: theme.subtextColor }]}>
              Buscando: {cityName}
            </Text>
          </View>

          {loading && (
            <View style={styles.stateContainer}>
              <ActivityIndicator size="large" color="#FFFFFF" />
              <Text style={[styles.stateText, { color: theme.subtextColor }]}>
                Carregando...
              </Text>
            </View>
          )}

          {!loading && error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorEmoji}>⚠️</Text>
              <Text style={styles.errorText}>{error}</Text>
              <TouchableOpacity
                onPress={fetchAll}
                style={styles.retryButton}
                activeOpacity={0.85}
              >
                <Text style={styles.retryText}>Tentar novamente</Text>
              </TouchableOpacity>
            </View>
          )}

          {!loading && !error && weatherData && (
            <WeatherCard weather={weatherData} forecast={forecast} />
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 40,
  },

  backButton: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 4,
  },

  backText: {
    fontSize: 16,
    fontWeight: "500",
  },

  header: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    paddingTop: 8,
    alignItems: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 15,
    fontWeight: "400",
  },

  stateContainer: {
    alignItems: "center",
    paddingTop: 80,
    gap: 16,
  },
  stateText: {
    fontSize: 16,
    fontWeight: "500",
  },

  errorBox: {
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 20,
    marginHorizontal: 20,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    gap: 12,
  },

  errorEmoji: {
    fontSize: 36,
  },

  errorText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 22,
  },

  retryButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 28,
    paddingVertical: 12,
    marginTop: 8,
  },

  retryText: {
    color: "#1A3A6B",
    fontSize: 15,
    fontWeight: "700",
  },
});
