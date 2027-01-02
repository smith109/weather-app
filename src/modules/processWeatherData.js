export function processWeatherData(data) {
  const { resolvedAddress, currentConditions } = data;

  return {
    location: resolvedAddress,
    current: {
      conditions: currentConditions.conditions,
      feelsLike: currentConditions.feelslike,
      temperature: currentConditions.temp,
    },
  };
}
