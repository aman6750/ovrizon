import React from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import {
  TrendingUp,
  Security,
  SupportAgent,
  Speed,
  Business,
  Code,
} from '@mui/icons-material'

const About = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const team = [
    {
      name: 'Amit Kumar',
      role: 'CEO & Founder',
      avatar: 'AK',
      bio: '15+ years in technology leadership and digital transformation.',
    },
    {
      name: 'Priya Sharma',
      role: 'CTO',
      avatar: 'PS',
      bio: 'Expert in cloud architecture and scalable system design.',
    },
    {
      name: 'Rajesh Patel',
      role: 'Lead Developer',
      avatar: 'RP',
      bio: 'Full-stack developer specializing in modern web technologies.',
    },
  ]

  const values = [
    {
      icon: <TrendingUp sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Innovation',
      description: 'We stay ahead of technology trends to deliver cutting-edge solutions.',
    },
    {
      icon: <Security sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Security',
      description: 'Enterprise-grade security is built into every solution we create.',
    },
    {
      icon: <SupportAgent sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Support',
      description: '24/7 support and maintenance to ensure your systems run smoothly.',
    },
    {
      icon: <Speed sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Efficiency',
      description: 'We deliver fast, efficient solutions that scale with your business.',
    },
  ]

  return (
    <Box sx={{ py: 8 }}>
      {/* Hero Section */}
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            variant="h1"
            component="h1"
            gutterBottom
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 700,
              color: 'text.primary',
            }}
          >
            About Ovrizon Technologies
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: 'text.secondary',
              maxWidth: '800px',
              mx: 'auto',
              fontSize: { xs: '1.1rem', md: '1.3rem' },
              lineHeight: 1.6,
            }}
          >
            We are a team of passionate technologists dedicated to transforming businesses through innovative digital solutions.
          </Typography>
        </Box>

        {/* Company Story */}
        <Grid container spacing={6} alignItems="center" sx={{ mb: 8 }}>
          <Grid item xs={12} md={6}>
            <Typography
              variant="h3"
              component="h2"
              gutterBottom
              sx={{
                fontSize: { xs: '1.8rem', md: '2.2rem' },
                fontWeight: 600,
                color: 'text.primary',
                mb: 3,
              }}
            >
              Our Story
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '1rem', md: '1.1rem' },
                lineHeight: 1.7,
                color: 'text.secondary',
                mb: 3,
              }}
            >
              Founded in 2020, Ovrizon Technologies emerged from a simple vision: to make advanced technology 
              accessible to businesses of all sizes. What started as a small team of passionate developers 
              has grown into a trusted partner for hundreds of companies across India.
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '1rem', md: '1.1rem' },
                lineHeight: 1.7,
                color: 'text.secondary',
              }}
            >
              We believe that every business, regardless of size, deserves access to world-class technology 
              solutions that can drive growth, improve efficiency, and create lasting value for their customers.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: 16,
                p: 4,
                color: 'white',
                textAlign: 'center',
              }}
            >
              <Business sx={{ fontSize: 80, mb: 2, opacity: 0.9 }} />
              <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                100+
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>
                Projects Completed
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Our Values */}
        <Box sx={{ mb: 8 }}>
          <Typography
            variant="h3"
            component="h2"
            gutterBottom
            sx={{
              textAlign: 'center',
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 600,
              color: 'text.primary',
              mb: 6,
            }}
          >
            Our Values
          </Typography>
          <Grid container spacing={4}>
            {values.map((value, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    p: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                    },
                  }}
                >
                  <CardContent>
                    <Box sx={{ mb: 2 }}>
                      {value.icon}
                    </Box>
                    <Typography
                      variant="h6"
                      component="h3"
                      gutterBottom
                      sx={{
                        fontWeight: 600,
                        fontSize: '1.2rem',
                        color: 'text.primary',
                      }}
                    >
                      {value.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        fontSize: '0.95rem',
                      }}
                    >
                      {value.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Our Team */}
        <Box>
          <Typography
            variant="h3"
            component="h2"
            gutterBottom
            sx={{
              textAlign: 'center',
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 600,
              color: 'text.primary',
              mb: 6,
            }}
          >
            Meet Our Team
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {team.map((member, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    p: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                    },
                  }}
                >
                  <CardContent>
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        mx: 'auto',
                        mb: 2,
                        backgroundColor: 'primary.main',
                        fontSize: '1.5rem',
                        fontWeight: 600,
                      }}
                    >
                      {member.avatar}
                    </Avatar>
                    <Typography
                      variant="h6"
                      component="h3"
                      gutterBottom
                      sx={{
                        fontWeight: 600,
                        color: 'text.primary',
                      }}
                    >
                      {member.name}
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        color: 'primary.main',
                        fontWeight: 500,
                        mb: 2,
                      }}
                    >
                      {member.role}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        fontSize: '0.9rem',
                      }}
                    >
                      {member.bio}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  )
}

export default About
