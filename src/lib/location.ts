import { City } from "@/data/cities";
import * as Location from "expo-location";

export async function getCurrentCity(): Promise<City> {
  const { status } = await Location.requestForegroundPermissionsAsync();

  if (status !== "granted") {
    throw new Error("Konum izni verilmedi");
  }

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });
  const { latitude, longitude } = position.coords;

  return {
    name: "Konumun",
    latitude: latitude,
    longitude: longitude,
  };
}
