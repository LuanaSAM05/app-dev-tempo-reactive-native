import { getWeatherIcon } from "@/services/weatherService";
import {
  getEmojiByWeatherId,
  getWeatherEmoji,
  getWeatherTheme,
} from "@/styles/colors";
import { ForecastItem, WeatherData } from "@/types/weather";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

interface WeatherCardProps {
  weather: WeatherData;
  forecast?: ForecastItem[];
}

function formatTime(unix: number, timezoneOffset: number): string {
  const utcMs = unix * 1000 + timezoneOffset * 1000;
  const date = new Date(utcMs);
  return `${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
}

function formatHour(dtTxt: string): string {
  const date = new Date(dtTxt.replace(" ", "T") + "Z");
  return `${String(date.getUTCHours()).padStart(2, "0")}h`;
}

function getUVLabel(uvi: number): string {
  if (uvi <= 2) return "Baixo";
  if (uvi <= 5) return "Moderado";
  if (uvi <= 7) return "Alto";
  if (uvi <= 10) return "Muito alto";
  return "Extremo";
}

export default function WeatherCard({ weather, forecast }: WeatherCardProps) {
  const theme = getWeatherTheme(weather);
  const emoji = getWeatherEmoji(weather);
  const sub = theme.pillText + "80";

  return (
    <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
      {/* Cidade + País */}
      <View style={styles.cityRow}>
        <Text style={styles.cityName}>{weather.name}</Text>
        <View style={styles.countryBadge}>
          <Text style={styles.countryText}>{weather.sys.country}</Text>
        </View>
      </View>

      {/* Ícone */}
      {weather.weather[0] && (
        <Image
          source={{ uri: getWeatherIcon(weather.weather[0].icon) }}
          style={styles.weatherIcon}
        />
      )}

      {/* Temperatura */}
      <Text style={[styles.temperature, { color: theme.accentColorDark }]}>
        {Math.round(weather.main.temp)}°C
      </Text>

      {/* Descrição */}
      {weather.weather[0] && (
        <View
          style={[
            styles.descriptionPill,
            { backgroundColor: theme.pillBackground },
          ]}
        >
          <Text style={[styles.descriptionText, { color: theme.pillText }]}>
            {emoji} {weather.weather[0].description}
          </Text>
        </View>
      )}

      {/* Min / Max */}
      <View style={styles.minMaxRow}>
        <Text style={[styles.minMaxText, { color: sub }]}>
          ↓ {Math.round(weather.main.temp_min)}°C
        </Text>
        <View
          style={[styles.minMaxDot, { backgroundColor: theme.accentColor }]}
        />
        <Text style={[styles.minMaxText, { color: sub }]}>
          ↑ {Math.round(weather.main.temp_max)}°C
        </Text>
      </View>

      <View style={styles.divider} />

      {/* Sensação / Umidade / Vento */}
      <View style={styles.row}>
        <View style={[styles.pill, { backgroundColor: theme.pillBackground }]}>
          <Text style={[styles.pillLabel, { color: sub }]}>Sensação</Text>
          <Text style={[styles.pillValue, { color: theme.pillText }]}>
            {Math.round(weather.main.feels_like)}°C
          </Text>
        </View>
        <View style={[styles.pill, { backgroundColor: theme.pillBackground }]}>
          <Text style={[styles.pillLabel, { color: sub }]}>Umidade</Text>
          <Text style={[styles.pillValue, { color: theme.pillText }]}>
            {weather.main.humidity}%
          </Text>
        </View>
        <View style={[styles.pill, { backgroundColor: theme.pillBackground }]}>
          <Text style={[styles.pillLabel, { color: sub }]}>Vento</Text>
          <Text style={[styles.pillValue, { color: theme.pillText }]}>
            {weather.wind.speed.toFixed(1)}m/s
          </Text>
        </View>
      </View>

      {/* Pressão + Visibilidade */}
      <View style={[styles.row, { marginTop: 8 }]}>
        <View style={[styles.pill, { backgroundColor: theme.pillBackground }]}>
          <Text style={[styles.pillLabel, { color: sub }]}>Pressão</Text>
          <Text style={[styles.pillValue, { color: theme.pillText }]}>
            {weather.main.pressure} hPa
          </Text>
        </View>
        {weather.visibility !== undefined && (
          <View
            style={[styles.pill, { backgroundColor: theme.pillBackground }]}
          >
            <Text style={[styles.pillLabel, { color: sub }]}>Visibilidade</Text>
            <Text style={[styles.pillValue, { color: theme.pillText }]}>
              {(weather.visibility / 1000).toFixed(1)} km
            </Text>
          </View>
        )}
      </View>

      {/* Nascer / Pôr do sol */}
      {weather.sys.sunrise && weather.sys.sunset && (
        <View style={[styles.row, { marginTop: 8 }]}>
          <View
            style={[styles.sunPill, { backgroundColor: theme.pillBackground }]}
          >
            <Text style={styles.sunEmoji}>🌅</Text>
            <View>
              <Text style={[styles.pillLabel, { color: sub }]}>Nascer</Text>
              <Text style={[styles.pillValue, { color: theme.pillText }]}>
                {formatTime(weather.sys.sunrise, weather.timezone)}
              </Text>
            </View>
          </View>
          <View
            style={[styles.sunPill, { backgroundColor: theme.pillBackground }]}
          >
            <Text style={styles.sunEmoji}>🌇</Text>
            <View>
              <Text style={[styles.pillLabel, { color: sub }]}>Pôr do sol</Text>
              <Text style={[styles.pillValue, { color: theme.pillText }]}>
                {formatTime(weather.sys.sunset, weather.timezone)}
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Previsão horária */}
      {forecast && forecast.length > 0 && (
        <>
          <View style={styles.divider} />
          <Text style={[styles.sectionLabel, { color: sub }]}>
            Próximas horas
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.hourlyScroll}
          >
            {forecast.map((item, i) => {
              const fEmoji = getEmojiByWeatherId(
                item.weather[0]?.id ?? 800,
                item.weather[0]?.icon ?? "01d",
              );
              return (
                <View
                  key={i}
                  style={[
                    styles.hourlyItem,
                    { backgroundColor: theme.pillBackground },
                  ]}
                >
                  <Text style={[styles.hourlyTime, { color: sub }]}>
                    {formatHour(item.dt_txt)}
                  </Text>
                  <Text style={styles.hourlyEmoji}>{fEmoji}</Text>
                  <Text style={[styles.hourlyTemp, { color: theme.pillText }]}>
                    {Math.round(item.main.temp)}°
                  </Text>
                </View>
              );
            })}
          </ScrollView>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    padding: 24,
    marginHorizontal: 16,
    marginVertical: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },

  cityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 4,
  },

  cityName: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1A1A2E",
  },

  countryBadge: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },

  countryText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6B7280",
  },

  weatherIcon: {
    width: 110,
    height: 110,
    marginVertical: 4,
  },

  temperature: {
    fontSize: 76,
    fontWeight: "800",
    lineHeight: 86,
    letterSpacing: -2,
  },

  descriptionPill: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 7,
    marginTop: 8,
    marginBottom: 2,
  },

  descriptionText: {
    fontSize: 15,
    fontWeight: "600",
    textTransform: "capitalize",
  },

  minMaxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },

  minMaxText: {
    fontSize: 14,
    fontWeight: "500",
  },

  minMaxDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },

  divider: {
    width: "90%",
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 18,
  },

  row: {
    flexDirection: "row",
    gap: 8,
    width: "100%",
  },

  pill: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 11,
    paddingHorizontal: 8,
    alignItems: "center",
  },

  pillLabel: {
    fontSize: 10,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.4,
    marginBottom: 4,
  },

  pillValue: {
    fontSize: 15,
    fontWeight: "700",
  },

  sunPill: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },

  sunEmoji: {
    fontSize: 22,
  },

  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 10,
    alignSelf: "flex-start",
  },

  hourlyScroll: {
    gap: 8,
    paddingRight: 4,
  },

  hourlyItem: {
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: "center",
    gap: 4,
    minWidth: 58,
  },

  hourlyTime: {
    fontSize: 11,
    fontWeight: "500",
  },

  hourlyEmoji: {
    fontSize: 20,
  },

  hourlyTemp: {
    fontSize: 14,
    fontWeight: "700",
  },
});