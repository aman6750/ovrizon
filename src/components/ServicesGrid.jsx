import React from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import {
  Web as WebIcon,
  Business as BusinessIcon,
  Cloud as CloudIcon,
  SmartToy as SmartToyIcon,
} from '@mui/icons-material'

const ServicesGrid = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const services = [
    {
      icon: <WebIcon sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'Website Development',
      description: 'Scalable websites & apps for modern businesses with cutting-edge technology and responsive design.',
      color: '#e3f2fd',
    },
    {
      icon: <BusinessIcon sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'IT Consultation',
      description: 'Expert advice for your business growth with strategic technology planning and digital transformation.',
      color: '#f3e5f5',
    },
    {
      icon: <CloudIcon sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'Cloud Solutions',
      description: 'Secure hosting & cloud migration services ensuring scalability, reliability, and cost optimization.',
      color: '#e8f5e8',
    },
    {
      icon: <SmartToyIcon sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'AI & Automation',
      description: 'Smarter processes for efficiency with AI-powered solutions and workflow automation.',
      color: '#fff3e0',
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
            Our Services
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
            Comprehensive technology solutions designed to accelerate your business growth
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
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
                    backgroundColor: service.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    py: 4,
                    borderTopLeftRadius: 16,
                    borderTopRightRadius: 16,
                  }}
                >
                  {service.icon}
                </Box>
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography
                    variant="h5"
                    component="h3"
                    gutterBottom
                    sx={{
                      fontWeight: 600,
                      color: 'text.primary',
                      fontSize: { xs: '1.2rem', md: '1.3rem' },
                    }}
                  >
                    {service.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.6,
                      fontSize: { xs: '0.9rem', md: '1rem' },
                    }}
                  >
                    {service.description}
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

export default ServicesGrid
