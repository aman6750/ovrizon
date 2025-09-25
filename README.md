# Ovrizon Technologies - Business Website

A modern, responsive business website built with React and Material-UI for Ovrizon Technologies, showcasing their IT services and solutions.

## 🚀 Features

- **Modern Design**: Clean, professional design with gradient backgrounds and smooth animations
- **Responsive Layout**: Fully responsive design that works on desktop, tablet, and mobile devices
- **Interactive Components**: Hover effects, smooth transitions, and interactive elements
- **Service Showcase**: Comprehensive display of all services offered
- **Client Testimonials**: Carousel of client testimonials with ratings
- **Portfolio Gallery**: Showcase of recent projects with technology stacks
- **Contact Form**: Functional contact form with validation
- **SEO Optimized**: Meta tags and semantic HTML structure

## 🛠️ Tech Stack

- **Frontend**: React 18
- **UI Framework**: Material-UI (MUI) v5
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Styling**: Emotion (CSS-in-JS)
- **Icons**: Material-UI Icons
- **Fonts**: Inter (Google Fonts)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation bar with mobile menu
│   ├── Hero.jsx        # Landing page hero section
│   ├── ServicesGrid.jsx # Services showcase grid
│   ├── AboutSection.jsx # About us section
│   ├── IndustriesSection.jsx # Industries we serve
│   ├── TestimonialsSection.jsx # Client testimonials carousel
│   ├── PortfolioSection.jsx # Portfolio showcase
│   └── Footer.jsx      # Footer with links and contact info
├── pages/              # Page components
│   ├── Home.jsx        # Home page with all sections
│   ├── About.jsx       # About page
│   ├── Services.jsx    # Services page
│   └── Contact.jsx     # Contact page with form
├── App.jsx             # Main app component with routing
└── main.jsx            # App entry point with theme setup
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ovrizon-technologies-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The build files will be created in the `dist/` directory, ready for deployment.

## 🌐 Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect the Vite configuration
4. Deploy with one click

### Netlify Deployment

1. Build the project: `npm run build`
2. Upload the `dist/` folder to Netlify
3. Configure redirects for SPA routing

### Manual Deployment

1. Run `npm run build`
2. Upload the contents of the `dist/` folder to your web server
3. Configure your server to serve `index.html` for all routes (SPA routing)

## 🎨 Customization

### Theme Customization

The theme can be customized in `src/main.jsx`:

```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Change primary color
    },
    // ... other theme options
  },
})
```

### Content Updates

- **Company Information**: Update in individual component files
- **Services**: Modify `src/components/ServicesGrid.jsx`
- **Testimonials**: Update `src/components/TestimonialsSection.jsx`
- **Portfolio**: Edit `src/components/PortfolioSection.jsx`

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 Pages

### Home Page
- Hero section with company headline
- About us section
- Services grid
- Industries we serve
- Client testimonials
- Portfolio showcase

### About Page
- Company story and mission
- Core values
- Team members
- Company statistics

### Services Page
- Detailed service descriptions
- Feature lists for each service
- Technology stacks
- Our process workflow
- Call-to-action section

### Contact Page
- Contact form with validation
- Contact information cards
- Business hours and response times
- Service areas

## 🎯 Performance Optimizations

- **Code Splitting**: Automatic code splitting with Vite
- **Image Optimization**: Optimized images with proper sizing
- **Lazy Loading**: Components loaded as needed
- **Bundle Optimization**: Separate vendor and MUI chunks
- **Font Optimization**: Preloaded Google Fonts

## 🔒 Security Features

- **Form Validation**: Client-side form validation
- **XSS Protection**: React's built-in XSS protection
- **Secure Headers**: Configured for production deployment

## 📈 SEO Features

- **Meta Tags**: Optimized meta descriptions and titles
- **Semantic HTML**: Proper HTML structure for accessibility
- **Open Graph**: Social media sharing optimization
- **Structured Data**: Ready for schema markup implementation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions:
- Email: contact@ovrizon.com
- Phone: +91 98765 43210

## 📄 License

This project is proprietary to Ovrizon Technologies. All rights reserved.

---

Built with ❤️ by Ovrizon Technologies
