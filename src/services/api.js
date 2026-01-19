// Recherche de villes avec api-adresse.data.gouv.fr
export const searchCities = async (query) => {
  if (!query || query.length < 2) return []

  const response = await fetch(
    `https://api-adresse.data.gouv.fr/search/?q=${query}&type=municipality&limit=5`
  )
  const data = await response.json()
  return data.features || []
}

// Reverse geocoding pour obtenir le nom de la ville depuis les coordonnées
export const reverseGeocode = async (lat, lon) => {
  const response = await fetch(
    `https://api-adresse.data.gouv.fr/reverse/?lat=${lat}&lon=${lon}&type=municipality`
  )
  const data = await response.json()
  if (data.features && data.features.length > 0) {
    return data.features[0].properties.label
  }
  return 'Position actuelle'
}

// Récupérer la météo
export const fetchWeather = async (lat, lon, cityName) => {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation,rain&timezone=auto`
  )

  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des données')
  }

  const data = await response.json()
  return { ...data, city: cityName }
}
