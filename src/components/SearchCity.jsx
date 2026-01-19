import { useState } from 'react'
import { TextField, Autocomplete, Box } from '@mui/material'
import { searchCities } from '../services/api'

function SearchCity({ onCitySelect }) {
  const [inputValue, setInputValue] = useState('')
  const [options, setOptions] = useState([])

  const handleInputChange = async (_, value) => {
    setInputValue(value)
    if (value.length >= 2) {
      const cities = await searchCities(value)
      setOptions(cities)
    } else {
      setOptions([])
    }
  }

  const handleCitySelect = (_, value) => {
    if (value) {
      onCitySelect({
        lat: value.geometry.coordinates[1],
        lon: value.geometry.coordinates[0],
        city: value.properties.label
      })
    }
  }

  return (
    <Box sx={{ mb: 4 }}>
      <Autocomplete
        options={options}
        getOptionLabel={(option) => option.properties?.label || ''}
        inputValue={inputValue}
        onInputChange={handleInputChange}
        onChange={handleCitySelect}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Rechercher une ville"
            fullWidth
            variant="outlined"
          />
        )}
        noOptionsText="Tapez pour rechercher une ville"
      />
    </Box>
  )
}

export default SearchCity
