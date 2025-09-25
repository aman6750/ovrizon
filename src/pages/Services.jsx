import React from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import {
  Web as WebIcon,
  Business as BusinessIcon,
  Cloud as CloudIcon,
  SmartToy as SmartToyIcon,
  CheckCircle,
  ArrowForward,
} from '@mui/icons-material'

const Services = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const services = [
    {
      icon: <WebIcon sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'Website Development',
      description: 'We create modern, responsive websites and web applications that drive engagement and conversions.',
      features: [
        'Responsive Design',
        'Modern UI/UX',
        'SEO Optimization',
        'Performance Optimization',
        'Cross-browser Compatibility',
        'Mobile-first Approach',
      ],
      technologies: ['React', 'Next.js', 'Vue.js', 'Node.js', 'MongoDB', 'PostgreSQL'],
      color: '#e3f2fd',
    },
    {
      icon: <BusinessIcon sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'IT Consultation',
      description: 'Strategic technology consulting to help your business make informed decisions and achieve digital transformation.',
      features: [
        'Technology Strategy',
        'Digital Transformation',
        'System Architecture',
        'Process Optimization',
        'Security Assessment',
        'Cost Optimization',
      ],
      technologies: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'CI/CD', 'Monitoring'],
      color: '#f3e5f5',
    },
    {
      icon: <CloudIcon sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'Cloud Solutions',
      description: 'Comprehensive cloud services including migration, infrastructure setup, and ongoing management.',
      features: [
        'Cloud Migration',
        'Infrastructure Setup',
        'Auto-scaling',
        'Backup & Recovery',
        'Security & Compliance',
        'Cost Monitoring',
      ],
      technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform'],
      color: '#e8f5e8',
    },
    {
      icon: <SmartToyIcon sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'AI & Automation',
      description: 'Intelligent automation solutions powered by AI to streamline processes and improve efficiency.',
      features: [
        'Process Automation',
        'AI Chatbots',
        'Data Analytics',
        'Machine Learning',
        'Workflow Optimization',
        'Predictive Analytics',
      ],
      technologies: ['Python', 'TensorFlow', 'OpenAI', 'RPA', 'Data Science', 'MLOps'],
      color: '#fff3e0',
    },
  ]

  const processSteps = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We understand your business goals and requirements to create a tailored strategy.',
    },
    {
      step: '02',
      title: 'Design & Development',
      description: 'Our team designs and develops your solution using the latest technologies.',
    },
    {
      step: '03',
      title: 'Testing & Quality',
      description: 'Rigorous testing ensures your solution is robust, secure, and performant.',
    },
    {
      step: '04',
      title: 'Deployment & Support',
      description: 'Smooth deployment followed by ongoing support and maintenance.',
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
            Our Services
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
            Comprehensive technology solutions designed to accelerate your business growth and digital transformation.
          </Typography>
        </Box>

        {/* Services Grid */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          {services.map((service, index) => (
            <Grid item xs={12} lg={6} key={index}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'all 0.3s ease',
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
                <CardContent sx={{ p: 4 }}>
                  <Typography
                    variant="h4"
                    component="h3"
                    gutterBottom
                    sx={{
                      fontWeight: 600,
                      color: 'text.primary',
                      mb: 2,
                    }}
                  >
                    {service.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.6,
                      mb: 3,
                    }}
                  >
                    {service.description}
                  </Typography>

                  {/* Features List */}
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    What's Included:
                  </Typography>
                  <List dense>
                    {service.features.map((feature, featureIndex) => (
                      <ListItem key={featureIndex} sx={{ px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <CheckCircle sx={{ color: 'primary.main', fontSize: 20 }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary={feature}
                          sx={{
                            '& .MuiListItemText-primary': {
                              fontSize: '0.9rem',
                            },
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>

                  {/* Technologies */}
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, mt: 3 }}>
                    Technologies:
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {service.technologies.map((tech, techIndex) => (
                      <Chip
                        key={techIndex}
                        label={tech}
                        size="small"
                        variant="outlined"
                        sx={{
                          fontSize: '0.75rem',
                          borderColor: 'primary.main',
                          color: 'primary.main',
                        }}
                      />
                    ))}
                  </Box>

                  <Button
                    variant="contained"
                    endIcon={<ArrowForward />}
                    sx={{
                      mt: 3,
                      width: '100%',
                      py: 1.5,
                      fontSize: '1rem',
                      fontWeight: 600,
                    }}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Our Process */}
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
            Our Process
          </Typography>
          <Grid container spacing={4}>
            {processSteps.map((step, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    p: 3,
                    position: 'relative',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -20,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 40,
                      height: 40,
                      backgroundColor: 'primary.main',
                      color: 'white',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '1.1rem',
                    }}
                  >
                    {step.step}
                  </Box>
                  <CardContent sx={{ pt: 4 }}>
                    <Typography
                      variant="h6"
                      component="h3"
                      gutterBottom
                      sx={{
                        fontWeight: 600,
                        color: 'text.primary',
                        mb: 2,
                      }}
                    >
                      {step.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        lineHeight: 1.6,
                      }}
                    >
                      {step.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* CTA Section */}
        <Box
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 16,
            p: 6,
            textAlign: 'center',
            color: 'white',
          }}
        >
          <Typography
            variant="h3"
            component="h2"
            gutterBottom
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 600,
              mb: 2,
            }}
          >
            Ready to Get Started?
          </Typography>
          <Typography
            variant="h6"
            sx={{
              opacity: 0.9,
              mb: 4,
              fontSize: { xs: '1rem', md: '1.2rem' },
            }}
          >
            Let's discuss your project and see how we can help transform your business.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                backgroundColor: 'white',
                color: 'primary.main',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                '&:hover': {
                  backgroundColor: 'grey.100',
                },
              }}
            >
              Get Free Consultation
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'white',
                color: 'white',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 500,
                '&:hover': {
                  borderColor: 'white',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              View Portfolio
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default Services

