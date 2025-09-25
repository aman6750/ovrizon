import React from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import {
  Visibility,
  GitHub,
  Launch,
} from '@mui/icons-material'

const PortfolioSection = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const portfolioItems = [
    {
      title: 'E-Commerce Platform',
      description: 'Modern e-commerce solution with advanced inventory management, payment integration, and AI-powered recommendations.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'E-commerce',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Healthcare Management System',
      description: 'HIPAA-compliant patient management system with appointment scheduling, medical records, and telemedicine features.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=500&h=300&fit=crop',
      technologies: ['React', 'Python', 'PostgreSQL', 'AWS'],
      category: 'Healthcare',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Real Estate Portal',
      description: 'Comprehensive property listing platform with virtual tours, advanced search filters, and CRM integration.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=300&fit=crop',
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'Cloudinary'],
      category: 'Real Estate',
      liveUrl: '#',
      githubUrl: '#',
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
            Our Portfolio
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
            Explore some of our recent projects and see the quality of our work
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {portfolioItems.map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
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
                    '& .project-image': {
                      transform: 'scale(1.05)',
                    },
                  },
                }}
              >
                <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={item.image}
                    alt={item.title}
                    className="project-image"
                    sx={{
                      transition: 'transform 0.3s ease',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)',
                      display: 'flex',
                      alignItems: 'flex-end',
                      p: 2,
                    }}
                  >
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton
                        size="small"
                        sx={{
                          backgroundColor: 'rgba(255,255,255,0.2)',
                          color: 'white',
                          '&:hover': {
                            backgroundColor: 'primary.main',
                          },
                        }}
                      >
                        <Visibility />
                      </IconButton>
                      <IconButton
                        size="small"
                        sx={{
                          backgroundColor: 'rgba(255,255,255,0.2)',
                          color: 'white',
                          '&:hover': {
                            backgroundColor: 'grey.700',
                          },
                        }}
                      >
                        <GitHub />
                      </IconButton>
                    </Box>
                  </Box>
                  <Chip
                    label={item.category}
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      backgroundColor: 'primary.main',
                      color: 'white',
                      fontWeight: 500,
                    }}
                  />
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
                    {item.title}
                  </Typography>
                  
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.6,
                      mb: 3,
                      fontSize: { xs: '0.9rem', md: '1rem' },
                    }}
                  >
                    {item.description}
                  </Typography>

                  {/* Technology Tags */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                    {item.technologies.map((tech, techIndex) => (
                      <Chip
                        key={techIndex}
                        label={tech}
                        size="small"
                        variant="outlined"
                        sx={{
                          fontSize: '0.75rem',
                          height: 24,
                          borderColor: 'primary.main',
                          color: 'primary.main',
                        }}
                      />
                    ))}
                  </Box>

                  {/* Action Buttons */}
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<Launch />}
                      sx={{
                        flexGrow: 1,
                        fontSize: '0.85rem',
                        py: 0.5,
                      }}
                    >
                      View Live
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<GitHub />}
                      sx={{
                        flexGrow: 1,
                        fontSize: '0.85rem',
                        py: 0.5,
                      }}
                    >
                      Code
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* View More Button */}
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button
            variant="outlined"
            size="large"
            sx={{
              px: 4,
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 600,
              borderWidth: 2,
              '&:hover': {
                borderWidth: 2,
                backgroundColor: 'primary.main',
                color: 'white',
              },
            }}
          >
            View All Projects
          </Button>
        </Box>
      </Container>
    </Box>
  )
}

export default PortfolioSection
