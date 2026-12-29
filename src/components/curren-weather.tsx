import { formatTemp } from "@/lib/format";
import { Weather } from "@/lib/weather";
import { getIconColor, getWeatherInfo } from "@/lib/weather-codes";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

interface Props {
  weather: Weather;
}
const CurrenWeather = ({ weather }: Props) => {
  const { current, daily } = weather;
  const info = getWeatherInfo(current.weatherCode, current.isDay);
  return (
    <View className="mb-8 mt-6">
      <View className="flex-row items-end justify-between">
        <Text className="font-outfit-thin text-[128px] leading-[136px] -tracking-tighter text-white">
          {current.temperature}
        </Text>
        <MaterialCommunityIcons
          name={info.icon}
          size={96}
          style={{ marginBottom: 16 }}
          color={getIconColor(info.icon)}
        />
      </View>
      <Text className="font-outfit-light text-3xl text-white">
        {info.label}
      </Text>
      <View className="mt-2 flex-row items-center gap-4">
        <Text className="font-outfit text-base text-white/80">
          Y:{formatTemp(daily[0].max)}
        </Text>
        <Text className="font-outfit text-base text-white/80">
          Y:{formatTemp(daily[0].min)}
        </Text>
        <View className="size-1 rounded-full bg-white/50">
          <Text className="font-outfit text-base text-white/80">
            Hissedilen {formatTemp(current.feelsLike)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default CurrenWeather;
