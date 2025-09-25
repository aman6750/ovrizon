import React, { useState } from 'react'
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Grid,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import {
  ArrowBackIos,
  ArrowForwardIos,
  Star,
} from '@mui/icons-material'

const TestimonialsSection = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO, TechStart India',
      company: 'Startup',
      avatar: 'RK',
      content: 'Ovrizon Technologies transformed our digital presence completely. Their expertise in modern web development helped us scale from 100 to 10,000+ users seamlessly.',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Director, HealthCare Plus',
      company: 'Healthcare',
      avatar: 'PS',
      content: 'The HIPAA-compliant patient management system they built has streamlined our operations significantly. Highly professional and reliable team.',
      rating: 5,
    },
    {
      name: 'Amit Patel',
      role: 'Founder, PropertyHub',
      company: 'Real Estate',
      avatar: 'AP',
      content: 'Our property listing platform has seen a 300% increase in leads since Ovrizon redesigned and optimized it. Exceptional work!',
      rating: 5,
    },
    {
      name: 'Sunita Reddy',
      role: 'Owner, FashionStore Online',
      company: 'E-commerce',
      avatar: 'SR',
      content: 'The e-commerce solution they provided has boosted our sales by 250%. Their cloud infrastructure ensures zero downtime during peak seasons.',
      rating: 5,
    },
    {
      name: 'Vikram Singh',
      role: 'CTO, ManufacturingCorp',
      company: 'SME',
      avatar: 'VS',
      content: 'Their AI automation solutions have reduced our operational costs by 40%. The team understands business needs perfectly.',
      rating: 5,
    },
  ]

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    )
  }

  const handleNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    )
  }

  const visibleTestimonials = isMobile ? 1 : 3
  const startIndex = currentIndex
  const endIndex = Math.min(startIndex + visibleTestimonials, testimonials.length)
  const displayTestimonials = testimonials.slice(startIndex, endIndex)

  return (
    <Box sx={{ py: 8, backgroundColor: 'background.default' }}>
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
            Trusted by Businesses Across India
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
            See what our clients say about working with Ovrizon Technologies
          </Typography>
        </Box>

        <Box sx={{ position: 'relative' }}>
          {/* Navigation Arrows */}
          {!isMobile && (
            <>
              <IconButton
                onClick={handlePrevious}
                sx={{
                  position: 'absolute',
                  left: -60,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: 'white',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  zIndex: 2,
                  '&:hover': {
                    backgroundColor: 'primary.main',
                    color: 'white',
                  },
                }}
              >
                <ArrowBackIos />
              </IconButton>
              <IconButton
                onClick={handleNext}
                sx={{
                  position: 'absolute',
                  right: -60,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: 'white',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  zIndex: 2,
                  '&:hover': {
                    backgroundColor: 'primary.main',
                    color: 'white',
                  },
                }}
              >
                <ArrowForwardIos />
              </IconButton>
            </>
          )}

          <Grid container spacing={4}>
            {displayTestimonials.map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    p: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                >
                  <CardContent>
                    {/* Rating Stars */}
                    <Box sx={{ mb: 2 }}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} sx={{ color: '#ffd700', fontSize: 20 }} />
                      ))}
                    </Box>

                    {/* Testimonial Content */}
                    <Typography
                      variant="body1"
                      sx={{
                        fontStyle: 'italic',
                        color: 'text.secondary',
                        lineHeight: 1.6,
                        mb: 3,
                        fontSize: { xs: '0.95rem', md: '1rem' },
                      }}
                    >
                      "{testimonial.content}"
                    </Typography>

                    {/* Avatar and Info */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                      <Avatar
                        sx={{
                          backgroundColor: 'primary.main',
                          width: 56,
                          height: 56,
                          fontSize: '1.2rem',
                          fontWeight: 600,
                        }}
                      >
                        {testimonial.avatar}
                      </Avatar>
                      <Box sx={{ textAlign: 'left' }}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 600,
                            color: 'text.primary',
                            fontSize: '1rem',
                          }}
                        >
                          {testimonial.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            fontSize: '0.85rem',
                          }}
                        >
                          {testimonial.role}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'primary.main',
                            fontWeight: 500,
                            fontSize: '0.8rem',
                          }}
                        >
                          {testimonial.company}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Mobile Navigation Dots */}
          {isMobile && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, gap: 1 }}>
              {testimonials.map((_, index) => (
                <Box
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    backgroundColor: currentIndex === index ? 'primary.main' : 'grey.300',
                    cursor: 'pointer',
                    transition: 'background-color 0.3s ease',
                  }}
                />
              ))}
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  )
}

export default TestimonialsSection
