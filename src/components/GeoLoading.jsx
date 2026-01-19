import { Box, Typography, CircularProgress } from '@mui/material'
import { MyLocation } from '@mui/icons-material'

function GeoLoading() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mt: 4 }}>
      <MyLocation color="primary" />
      <Typography>Localisation en cours...</Typography>
      <CircularProgress size={24} />
    </Box>
  )
}

export default GeoLoading
