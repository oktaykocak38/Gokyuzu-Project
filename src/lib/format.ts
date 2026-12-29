export function formatTemp(value: number) {
  return `${Math.round(value)}°`;
}
export function formatHour(time: string) {
  return time.slice(11, 16);
}
export function formatDayName(date: string, index: number) {
  if (index === 0) return "Bugün";
  return new Date(date).toLocaleDateString("tr", { weekday: "short" });
}
