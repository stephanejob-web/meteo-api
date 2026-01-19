import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Container, Typography, CircularProgress, Alert, Box } from '@mui/material'

import WeatherCard from './components/WeatherCard'
import SearchCity from './components/SearchCity'
import GeoLoading from './components/GeoLoading'
import { reverseGeocode, fetchWeather } from './services/api'

function App() {
  const [location, setLocation] = useState(null)
  const [geoError, setGeoError] = useState(null)

  // Géolocalisation au démarrage
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          const cityName = await reverseGeocode(latitude, longitude)
          setLocation({ lat: latitude, lon: longitude, city: cityName })
        },
        (error) => {
          console.error('Erreur géolocalisation:', error)
          setGeoError('Impossible de vous localiser')
        }
      )
    } else {
      setGeoError('Géolocalisation non supportée')
    }
  }, [])

  const { data: weather, isLoading, error } = useQuery({
    queryKey: ['weather', location?.lat, location?.lon],
    queryFn: () => fetchWeather(location.lat, location.lon, location.city),
    enabled: !!location,
  })

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom textAlign="center" fontWeight="bold">
        Application Météo
      </Typography>

      <SearchCity onCitySelect={setLocation} />

      {!location && !geoError && <GeoLoading />}

      {geoError && <Alert severity="warning" sx={{ mb: 2, borderRadius: 2 }}>{geoError}</Alert>}

      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress size={60} />
        </Box>
      )}

      {error && <Alert severity="error" sx={{ borderRadius: 2 }}>{error.message}</Alert>}

      {weather && <WeatherCard weather={weather} />}
    </Container>
  )
}

export default App
