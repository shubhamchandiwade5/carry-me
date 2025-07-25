import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Box,
  Container,
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

import kedarnath from '../images/KedarnathTemple.png';
import vaishnoDevi from '../images/VaishnoDevi.png';
import badrinath from '../images/BadrinathTemple.png';
import amarnath from '../images/Amarnath.png';

const images = [kedarnath, vaishnoDevi, badrinath, amarnath];

function HomePage() {
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000); // change every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const handleGetStarted = () => {
    navigate('/destinations');
  };

  return (
    <>
      {/* Transparent Navbar */}
      <AppBar
        position="absolute"
        elevation={0}
        sx={{
          backgroundColor: 'transparent',
          color: 'white',
        }}
      >
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Carry
          </Typography>
          <Button color="inherit" onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}>
            {language === 'en' ? 'हिन्दी' : 'English'}
          </Button>
          <Button color="inherit" component={Link} to="/register">
            {language === 'en' ? 'Register' : 'पंजीकरण'}
          </Button>
          <Button color="inherit" component={Link} to="/login">
            {language === 'en' ? 'Login' : 'लॉगिन'}
          </Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box sx={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
        <img
          src={images[currentImage]}
          alt="hero"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: -1,
          }}
        />

        {/* Dark overlay */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            zIndex: 0,
          }}
        />

        {/* Text content */}
        <Container
          sx={{
            position: 'absolute',
            bottom: 40,
            left: 40,
            zIndex: 1,
            maxWidth: '500px',
            color: 'white',
          }}
        >
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            {language === 'en'
              ? 'Your journey to the divine begins here.'
              : 'आपकी आध्यात्मिक यात्रा यहीं से शुरू होती है।'}
          </Typography>
          <Typography variant="subtitle1" paragraph>
            {language === 'en'
              ? 'Book trusted rides to India’s sacred destinations.'
              : 'भारत के पवित्र स्थलों के लिए भरोसेमंद सवारी बुक करें।'}
          </Typography>
          <Button
            variant="contained"
            size="large"
            color="secondary"
            onClick={handleGetStarted}
          >
            {language === 'en' ? 'Get Started' : 'शुरू करें'}
          </Button>
        </Container>
      </Box>
    </>
  );
}

export default HomePage;
