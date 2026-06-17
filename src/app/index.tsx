import SearchBar from "@/components/SearchBar";
import WeatherParticles from "@/components/WeatherParticles";
import { useLocation } from "@/hooks/useLocation";
import { useRecentCities } from "@/hooks/useRecentCities";
import { getCurrentWeatherByCoords } from "@/services/weatherService";
import { getEmojiByWeatherId } from "@/styles/colors";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HOME_GRADIENT: [string, string, string] = [
  "#1A3A6B",
  "#2563EB",
  "#60A5FA",
];

export default function App() {
  const { getCurrentLocation, loading } = useLocation();
  const { recentCities, clearRecents } = useRecentCities();
  const router = useRouter();

  const handleSearch = (cityName: string) => {
    router.push({ pathname: "/details", params: { cityName } });
  };

  const handleLocation = async () => {
    const locationResult = await getCurrentLocation();
    if (!locationResult.success) {
      Alert.alert("Erro", locationResult.error);
      return;
    }
    const { latitude, longitude } = locationResult.coordinates;
    const weatherResult = await getCurrentWeatherByCoords(latitude, longitude);
    if (!weatherResult.success) {
      Alert.alert("Erro", weatherResult.error);
      return;
    }
    router.push({
      pathname: "/details",
      params: { cityName: weatherResult.data.name },
    });
  };

  return (
    <View style={styles.flex}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={HOME_GRADIENT}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <WeatherParticles type="none" />

      <SafeAreaView style={styles.flex}>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.appName}>⛅ Dev Tempo</Text>
            <Text style={styles.appSubtitle}>
              Busque o clima em qualquer cidade do mundo
            </Text>
          </View>

          <SearchBar onSearch={handleSearch} />

          <TouchableOpacity
            onPress={handleLocation}
            style={styles.gpsButton}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#2563EB" size="small" />
            ) : (
              <>
                <Text style={styles.gpsIcon}>📍</Text>
                <Text style={styles.gpsButtonText}>Usar minha localização</Text>
              </>
            )}
          </TouchableOpacity>

          {recentCities.length > 0 ? (
            <View style={styles.recentsSection}>
              <View style={styles.recentsHeader}>
                <Text style={styles.recentsLabel}>Buscas recentes</Text>
                <TouchableOpacity onPress={clearRecents} activeOpacity={0.7}>
                  <Text style={styles.clearText}>Limpar</Text>
                </TouchableOpacity>
              </View>
              {recentCities.map((city, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.recentItem}
                  onPress={() => handleSearch(city.name)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.recentEmoji}>
                    {getEmojiByWeatherId(city.weatherId, city.icon)}
                  </Text>
                  <View style={styles.recentInfo}>
                    <Text style={styles.recentCity}>{city.name}</Text>
                    <Text style={styles.recentCondition} numberOfLines={1}>
                      {city.description}
                    </Text>
                  </View>
                  <View style={styles.recentRight}>
                    <Text style={styles.recentTemp}>{city.temp}°C</Text>
                    <Text style={styles.recentCountry}>{city.country}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.hintContainer}>
              <Text style={styles.hintText}>
                🌎 Digite o nome de uma cidade acima para começar
              </Text>
            </View>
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

  header: {
    paddingTop: 32,
    paddingBottom: 28,
    paddingHorizontal: 24,
    alignItems: "center",
  },

  appName: {
    fontSize: 34,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: -0.5,
    marginBottom: 8,
  },

  appSubtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.70)",
    textAlign: "center",
    lineHeight: 22,
  },

  gpsButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: 10,
    paddingVertical: 16,
    borderRadius: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },

  gpsIcon: {
    fontSize: 18,
  },

  gpsButtonText: {
    color: "#1A3A6B",
    fontSize: 16,
    fontWeight: "700",
  },

  recentsSection: {
    marginTop: 28,
    marginHorizontal: 20,
  },

  recentsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  recentsLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "rgba(255,255,255,0.55)",
    textTransform: "uppercase",
    letterSpacing: 0.7,
  },

  clearText: {
    fontSize: 13,
    color: "rgba(255,255,255,0.45)",
    fontWeight: "500",
  },

  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 16,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },

  recentEmoji: {
    fontSize: 26,
  },

  recentInfo: {
    flex: 1,
  },

  recentCity: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  recentCondition: {
    fontSize: 13,
    color: "rgba(255,255,255,0.60)",
    marginTop: 2,
    textTransform: "capitalize",
  },

  recentRight: {
    alignItems: "flex-end",
  },

  recentTemp: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  recentCountry: {
    fontSize: 12,
    color: "rgba(255,255,255,0.50)",
    marginTop: 2,
  },

  hintContainer: {
    marginTop: 52,
    alignItems: "center",
    paddingHorizontal: 32,
  },

  hintText: {
    color: "rgba(255,255,255,0.40)",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
});
