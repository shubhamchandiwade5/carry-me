import React, { useEffect, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Box,
  Grid,
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

import ponyImg from '../images/pony.png';
import palkiImg from '../images/palki.png';
import pithooImg from '../images/pithoo.png';

const services = [
  {
    key: 'pony',
    label: { en: 'Pony', hi: 'घोड़ा' },
    description: {
      en: 'Ride on a pony to reach your destination comfortably.',
      hi: 'आरामदायक यात्रा के लिए घोड़े की सवारी करें।',
    },
    image: ponyImg,
  },
  {
    key: 'palki',
    label: { en: 'Palki', hi: 'पालकी' },
    description: {
      en: 'Traditional palanquin service for elders and devotees.',
      hi: 'बुजुर्गों और श्रद्धालुओं के लिए पारंपरिक पालकी सेवा।',
    },
    image: palkiImg,
  },
  {
    key: 'pithoo',
    label: { en: 'Pithoo', hi: 'पिट्ठू' },
    description: {
      en: 'Porter service to carry your luggage or children.',
      hi: 'सामान या बच्चों को ले जाने के लिए पिट्ठू सेवा।',
    },
    image: pithooImg,
  },
];

function ServiceSelection() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const selected = localStorage.getItem('destination');
    if (selected) setDestination(selected);
    else navigate('/destinations');
  }, [navigate]);

  const handleServiceSelect = (serviceKey) => {
    localStorage.setItem('service', serviceKey);

    const isLoggedIn = localStorage.getItem('user');

    if (isLoggedIn) {
      navigate('/pickup-drop');
    } else {
      navigate('/register');
    }
  };

  return (
    <>
      {/* Transparent Navbar */}
      <AppBar
        position="absolute"
        elevation={0}
        sx={{ backgroundColor: 'transparent', color: 'black' }}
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

      {/* Service Cards */}
      <Box sx={{ mt: 12, px: 4 }}>
        <Typography variant="h4" gutterBottom align="center">
          {language === 'en'
            ? `Choose a service for ${destination}`
            : `${destination} के लिए सेवा चुनें`}
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {services.map((service) => (
            <Grid item xs={12} sm={6} md={4} key={service.key}>
              <Card
                onClick={() => handleServiceSelect(service.key)}
                sx={{
                  cursor: 'pointer',
                  height: '100%',
                  boxShadow: 6,
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'scale(1.05)',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={service.image}
                  alt={service.label[language]}
                  sx={{ objectFit: 'contain', p: 2 }}
                />
                <CardContent>
                  <Typography variant="h5" align="center" gutterBottom>
                    {service.label[language]}
                  </Typography>
                  <Typography variant="body2" align="center" color="text.secondary">
                    {service.description[language]}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}

export default ServiceSelection;
