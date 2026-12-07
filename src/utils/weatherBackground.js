export const getWeatherBackground = (place) => {
  if (!place) return ''

  const condition = place.current.condition.text.toLowerCase()
  const temperature = place.current.temp_c
  const isDay = place.current.is_day === 1

  if (condition.includes('thunder')) {
    return isDay ? 'bg-thunder-day' : 'bg-thunder-night'
  }

  if (condition.includes('snow') || condition.includes('blizzard')) {
    return isDay ? 'bg-snow-day' : 'bg-snow-night'
  }

  if (condition.includes('freezing rain') || condition.includes('freezing drizzle')) {
    return isDay ? 'bg-freezing-rain-day' : 'bg-freezing-rain-night'
  }

  if (condition.includes('rain') || condition.includes('drizzle')) {
    return isDay ? 'bg-rain-day' : 'bg-rain-night'
  }

  if (temperature <= 5) {
    return isDay ? 'bg-cold-day' : 'bg-cold-night'
  }

  if (condition.includes('cloud') || condition.includes('overcast')) {
    return isDay ? 'bg-cloudy-day' : 'bg-cloudy-night'
  }

  return isDay ? 'bg-clear-day' : 'bg-clear-night'
}
