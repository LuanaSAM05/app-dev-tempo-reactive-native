import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, StyleSheet, View } from "react-native";
import Svg, { Circle, Line } from "react-native-svg";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

interface WeatherParticlesProps {
  type: "rain" | "snow" | "sun" | "clouds" | "storm" | "none";
}

function RainDrop({ delay, x }: { delay: number; x: number }) {
  const translateY = useRef(new Animated.Value(-30)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const height = 14 + Math.random() * 14;
  const speed = 550 + Math.random() * 400;

  useEffect(() => {
    const loop = () => {
      translateY.setValue(-30);
      opacity.setValue(0);

      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0.6,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: SCREEN_HEIGHT * 0.6,
            duration: speed,
            useNativeDriver: true,
          }),
        ]),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 60,
          useNativeDriver: true,
        }),
      ]).start(() => loop());
    };

    loop();
  }, []);

  return (
    <Animated.View
      style={[
        styles.raindrop,
        {
          left: x,
          height,
          opacity,
          transform: [{ translateY }],
        },
      ]}
    />
  );
}

function Snowflake({ delay, x }: { delay: number; x: number }) {
  const translateY = useRef(new Animated.Value(-20)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const size = 4 + Math.random() * 6;
  const speed = 3500 + Math.random() * 3000;
  const drift = (Math.random() - 0.5) * 60;

  useEffect(() => {
    const loop = () => {
      translateY.setValue(-20);
      translateX.setValue(0);
      opacity.setValue(0);

      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0.75,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: SCREEN_HEIGHT * 0.6,
            duration: speed,
            useNativeDriver: true,
          }),
          Animated.timing(translateX, {
            toValue: drift,
            duration: speed,
            useNativeDriver: true,
          }),
        ]),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => loop());
    };

    loop();
  }, []);

  return (
    <Animated.View
      style={[
        styles.snowflake,
        {
          left: x,
          width: size,
          height: size,
          borderRadius: size / 2,
          opacity,
          transform: [{ translateY }, { translateX }],
        },
      ]}
    />
  );
}

function CloudPuff({
  delay,
  y,
  size,
}: {
  delay: number;
  y: number;
  size: number;
}) {
  const translateX = useRef(new Animated.Value(-size - 20)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const speed = 20000 + Math.random() * 12000;

  useEffect(() => {
    const loop = () => {
      translateX.setValue(-size - 20);
      opacity.setValue(0);

      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0.2,
            duration: 2500,
            useNativeDriver: true,
          }),
          Animated.timing(translateX, {
            toValue: SCREEN_WIDTH + size + 20,
            duration: speed,
            useNativeDriver: true,
          }),
        ]),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]).start(() => loop());
    };

    loop();
  }, []);

  return (
    <Animated.View
      style={[
        styles.cloud,
        {
          top: y,
          width: size,
          height: size * 0.55,
          borderRadius: size * 0.28,
          opacity,
          transform: [{ translateX }],
        },
      ]}
    />
  );
}

function LightningFlash() {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const flash = () => {
      Animated.sequence([
        Animated.delay(3500 + Math.random() * 6000),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 55,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 90,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.25,
          duration: 45,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 130,
          useNativeDriver: true,
        }),
      ]).start(() => flash());
    };

    flash();
  }, []);

  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        {
          backgroundColor: "#FBBF24",
          opacity,
        },
      ]}
    />
  );
}

function SunGlow() {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.08,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 2500,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const rays = Array.from({ length: 12 });

  return (
    <Animated.View
      style={[
        styles.sunContainer,
        {
          transform: [{ scale }],
        },
      ]}
    >
      <Svg width={110} height={110}>
        {rays.map((_, i) => {
          const angle = (i * 360) / 12;
          const rad = (angle * Math.PI) / 180;

          const x1 = 55 + Math.cos(rad) * 28;
          const y1 = 55 + Math.sin(rad) * 28;

          const x2 = 55 + Math.cos(rad) * 42;
          const y2 = 55 + Math.sin(rad) * 42;

          return (
            <Line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="rgba(255,255,255,0.45)"
              strokeWidth={2}
              strokeLinecap="round"
            />
          );
        })}

        <Circle cx="55" cy="55" r="22" fill="rgba(255,255,255,0.18)" />
      </Svg>
    </Animated.View>
  );
}

export default function WeatherParticles({ type }: WeatherParticlesProps) {
  if (type === "none") return null;

  const rainDrops = Array.from({ length: 30 }, (_, i) => ({
    x: Math.random() * SCREEN_WIDTH,
    delay: i * 75,
  }));

  const snowFlakes = Array.from({ length: 22 }, (_, i) => ({
    x: Math.random() * SCREEN_WIDTH,
    delay: i * 160,
  }));

  const cloudPuffs = [
    { delay: 0, y: 15, size: 130 },
    { delay: 5000, y: 50, size: 95 },
    { delay: 9500, y: 8, size: 160 },
    { delay: 14000, y: 65, size: 110 },
  ];

  return (
    <View style={styles.container} pointerEvents="none">
      {(type === "rain" || type === "storm") &&
        rainDrops.map((d, i) => <RainDrop key={i} x={d.x} delay={d.delay} />)}

      {type === "storm" && <LightningFlash />}

      {type === "snow" &&
        snowFlakes.map((f, i) => <Snowflake key={i} x={f.x} delay={f.delay} />)}

      {type === "sun" && <SunGlow />}

      {type === "clouds" &&
        cloudPuffs.map((c, i) => (
          <CloudPuff key={i} delay={c.delay} y={c.y} size={c.size} />
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },

  raindrop: {
    position: "absolute",
    top: 0,
    width: 1.5,
    backgroundColor: "rgba(147,197,253,0.85)",
    borderRadius: 2,
  },

  snowflake: {
    position: "absolute",
    top: 0,
    backgroundColor: "rgba(255,255,255,0.92)",
  },

  sunContainer: {
    position: "absolute",
    top: 35,
    right: 3,
    width: 110,
    height: 110,
  },

  cloud: {
    position: "absolute",
    left: 0,
    backgroundColor: "rgba(255,255,255,0.92)",
  },
});
