export function convertTemp(celsius, unit) {
  return unit === 'F' ? (celsius * 9) / 5 + 32 : celsius
}

export function formatTemp(celsius, unit) {
  return `${Math.round(convertTemp(celsius, unit))}°${unit}`
}

export function formatWind(kmh, unit) {
  return unit === 'F'
    ? `${Math.round(kmh * 0.621371)} миль/год`
    : `${Math.round(kmh)} км/год`
}