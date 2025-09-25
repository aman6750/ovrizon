import React from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import {
  RocketLaunch,
  Business,
  Home,
  LocalHospital,
  ShoppingCart,
} from '@mui/icons-material'

const IndustriesSection = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const industries = [
    {
      icon: <RocketLaunch sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'Startups',
      description: 'Launch your digital presence with scalable solutions',
      color: '#e3f2fd',
    },
    {
      icon: <Business sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'SMEs',
      description: 'Grow your business with tailored technology solutions',
      color: '#f3e5f5',
    },
    {
      icon: <Home sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'Real Estate',
      description: 'Modern property management and listing platforms',
      color: '#e8f5e8',
    },
    {
      icon: <LocalHospital sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'Healthcare',
      description: 'HIPAA-compliant systems for healthcare providers',
      color: '#fff3e0',
    },
    {
      icon: <ShoppingCart sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'E-commerce',
      description: 'High-performance online stores and marketplaces',
      color: '#fce4ec',
    },
  ]

  return (
    <Box sx={{ py: 8, backgroundColor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h2"
            component="h2"
            gutterBottom
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 600,
              color: 'text.primary',
            }}
          >
            Industries We Serve
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'text.secondary',
              maxWidth: '600px',
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.1rem' },
            }}
          >
            Specialized solutions tailored to meet the unique needs of different industries
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {industries.map((industry, index) => (
            <Grid item xs={12} sm={6} md={4} lg={2.4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
                  },
                }}
              >
                <Box
                  sx={{
                    backgroundColor: industry.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    py: 4,
                    borderTopLeftRadius: 16,
                    borderTopRightRadius: 16,
                  }}
                >
                  {industry.icon}
                </Box>
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography
                    variant="h6"
                    component="h3"
                    gutterBottom
                    sx={{
                      fontWeight: 600,
                      color: 'text.primary',
                      fontSize: { xs: '1.1rem', md: '1.2rem' },
                    }}
                  >
                    {industry.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.5,
                      fontSize: { xs: '0.85rem', md: '0.9rem' },
                    }}
                  >
                    {industry.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}

export default IndustriesSection
