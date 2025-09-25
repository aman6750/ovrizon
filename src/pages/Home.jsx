import React from 'react'
import { Box, Typography, Container } from '@mui/material'

const Home = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h1" component="h1" gutterBottom sx={{ color: 'primary.main' }}>
          Ovrizon Technologies
        </Typography>
        <Typography variant="h4" sx={{ color: 'text.secondary', mb: 4 }}>
          Transforming Businesses with Technology & Cloud
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          React app is working! If you can see this, the basic setup is correct.
        </Typography>
      </Box>
    </Container>
  )
}

export default Home
