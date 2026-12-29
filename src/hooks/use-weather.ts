import { Weather, fetchWeather } from "@/lib/weather";
import { useEffect, useState } from "react";

const ERROR_MESSAGE =
  "Hava durumu yüklenemedi.İnternet bağlantınızı kontrol edin";

type Result = {
  key: string;
  weather: Weather | null;
  error: string | null;
};

export function useWeather(latitude: number, longitude: number) {
  const key = `${latitude},${longitude}`;
  const [result, setResult] = useState<Result | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchWeather(latitude, longitude)
      .then((weather) => setResult({ key, weather, error: null }))
      .catch(() => setResult({ key, weather: null, error: ERROR_MESSAGE }));
  }, [key, latitude, longitude]);

  const loading = result?.key !== key;

  async function refresh() {
    setRefreshing(true);
    try {
      const weather = await fetchWeather(latitude, longitude);
      setResult({ key, weather, error: null });
    } catch (error) {
      setResult({ key, weather: null, error: ERROR_MESSAGE });
    } finally {
      setRefreshing(false);
    }
  }

  return {
    weather: loading ? null : (result?.weather ?? null),
    error: loading ? null : (result?.error ?? null),
    loading,
    refreshing,
    refresh,
  };
}
