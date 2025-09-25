import React from 'react'
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import {
  LinkedIn,
  Twitter,
  Instagram,
  Email,
  Phone,
  LocationOn,
} from '@mui/icons-material'

const Footer = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ]

  const socialLinks = [
    { icon: <LinkedIn />, url: '#', label: 'LinkedIn' },
    { icon: <Twitter />, url: '#', label: 'Twitter' },
    { icon: <Instagram />, url: '#', label: 'Instagram' },
  ]

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'grey.900',
        color: 'white',
        py: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h5"
              component="h3"
              gutterBottom
              sx={{
                fontWeight: 700,
                color: 'primary.light',
                mb: 2,
              }}
            >
              Ovrizon Technologies
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'grey.300',
                lineHeight: 1.6,
                mb: 3,
              }}
            >
              Transforming businesses with cutting-edge technology solutions. 
              Your trusted partner for digital growth and innovation.
            </Typography>
            
            {/* Social Links */}
            <Box sx={{ display: 'flex', gap: 1 }}>
              {socialLinks.map((social, index) => (
                <IconButton
                  key={index}
                  sx={{
                    color: 'grey.400',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    '&:hover': {
                      backgroundColor: 'primary.main',
                      color: 'white',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                  aria-label={social.label}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography
              variant="h6"
              component="h4"
              gutterBottom
              sx={{
                fontWeight: 600,
                color: 'white',
                mb: 2,
              }}
            >
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  sx={{
                    color: 'grey.300',
                    textDecoration: 'none',
                    '&:hover': {
                      color: 'primary.light',
                    },
                    transition: 'color 0.3s ease',
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Services */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="h6"
              component="h4"
              gutterBottom
              sx={{
                fontWeight: 600,
                color: 'white',
                mb: 2,
              }}
            >
              Services
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {[
                'Website Development',
                'IT Consultation',
                'Cloud Solutions',
                'AI & Automation',
              ].map((service) => (
                <Typography
                  key={service}
                  sx={{
                    color: 'grey.300',
                    '&:hover': {
                      color: 'primary.light',
                      cursor: 'pointer',
                    },
                    transition: 'color 0.3s ease',
                  }}
                >
                  {service}
                </Typography>
              ))}
            </Box>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} md={3}>
            <Typography
              variant="h6"
              component="h4"
              gutterBottom
              sx={{
                fontWeight: 600,
                color: 'white',
                mb: 2,
              }}
            >
              Contact Info
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email sx={{ color: 'primary.light', fontSize: 20 }} />
                <Typography sx={{ color: 'grey.300', fontSize: '0.9rem' }}>
                  contact@ovrizon.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone sx={{ color: 'primary.light', fontSize: 20 }} />
                <Typography sx={{ color: 'grey.300', fontSize: '0.9rem' }}>
                  +91 98765 43210
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                <LocationOn sx={{ color: 'primary.light', fontSize: 20, mt: 0.5 }} />
                <Typography sx={{ color: 'grey.300', fontSize: '0.9rem' }}>
                  Mumbai, Maharashtra<br />
                  India 400001
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Copyright */}
        <Box
          sx={{
            borderTop: '1px solid',
            borderTopColor: 'grey.700',
            mt: 4,
            pt: 4,
            textAlign: 'center',
          }}
        >
          <Typography
            sx={{
              color: 'grey.400',
              fontSize: '0.9rem',
            }}
          >
            © 2024 Ovrizon Technologies. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

export default Footer
