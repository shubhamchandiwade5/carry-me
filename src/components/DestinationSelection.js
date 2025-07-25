import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Box,
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

const destinations = [
  {
    name: {
      en: 'Kedarnath',
      hi: 'केदारनाथ',
    },
    image: require('../images/KedarnathTemple.png'),
    description: {
      en: `A sacred Himalayan temple dedicated to Lord Shiva, Kedarnath is one of the most revered pilgrimage sites in India.`,
      hi: `भगवान शिव को समर्पित एक पवित्र हिमालयी मंदिर, केदारनाथ भारत के सबसे पूजनीय तीर्थ स्थलों में से एक है।`,
    },
  },
  {
    name: {
      en: 'Vaishno Devi',
      hi: 'वैष्णो देवी',
    },
    image: require('../images/VaishnoDevi.png'),
    description: {
      en: `A revered cave shrine nestled in the Trikuta Mountains, visited by millions of devotees each year.`,
      hi: `त्रिकुटा पर्वत में स्थित एक पूजनीय गुफा मंदिर, जिसे हर साल लाखों श्रद्धालु दर्शन करते हैं।`,
    },
  },
  {
    name: {
      en: 'Amarnath',
      hi: 'अमरनाथ',
    },
    image: require('../images/Amarnath.png'),
    description: {
      en: `Famous for its naturally formed ice Shiva Lingam, Amarnath is a spiritually significant and adventurous pilgrimage.`,
      hi: `प्राकृतिक रूप से बनने वाले बर्फ के शिवलिंग के लिए प्रसिद्ध, अमरनाथ एक आध्यात्मिक और साहसिक तीर्थ यात्रा है।`,
    },
  },
  {
    name: {
      en: 'Badrinath',
      hi: 'बद्रीनाथ',
    },
    image: require('../images/BadrinathTemple.png'),
    description: {
      en: `A sacred site among the Char Dhams, Badrinath is dedicated to Lord Vishnu. Located in Uttarakhand, it is surrounded by the stunning Garhwal hills.`,
      hi: `चार धामों में से एक पवित्र स्थल, बद्रीनाथ भगवान विष्णु को समर्पित है और उत्तराखंड के सुंदर गढ़वाल पहाड़ों में स्थित है।`,
    },
  },
];

function DestinationSelection() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState('en');

  const handleSelect = (destination) => {
    localStorage.setItem('destination', destination);
    navigate('/services');
  };

  return (
    <>
      {/* Transparent Navbar with Language Toggle */}
      <AppBar
        position="absolute"
        elevation={0}
        sx={{
          backgroundColor: 'transparent',
          color: 'black',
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

      {/* Scrollable Destination Cards */}
      <Box sx={{ mt: 12, px: 4 }}>
        <Typography variant="h4" gutterBottom align="center">
          {language === 'en' ? 'Select Your Destination' : 'अपना गंतव्य चुनें'}
        </Typography>

        <Box
          sx={{
            overflow: 'hidden',
            position: 'relative',
            width: '100%',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              gap: 4,
              animation: 'scrollLeft 20s linear infinite',
              '@keyframes scrollLeft': {
                '0%': { transform: 'translateX(0)' },
                '100%': { transform: 'translateX(-50%)' },
              },
            }}
          >
            {[...destinations, ...destinations].map((dest, index) => (
              <Card
                key={`${dest.name.en}-${index}`}
                onClick={() => handleSelect(dest.name.en)}
                sx={{
                  minWidth: 320,
                  maxWidth: 400,
                  height: 460,
                  flex: '0 0 auto',
                  cursor: 'pointer',
                  borderBottom: '4px solid #ccc',
                  boxShadow: 6,
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'scale(1.05)',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="250"
                  image={dest.image}
                  alt={dest.name[language]}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography variant="h6" align="center" gutterBottom sx={{ pb: 1 }}>
                    {dest.name[language]}
                  </Typography>
                  <Typography variant="body2" align="center" color="text.secondary">
                    {dest.description[language]}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default DestinationSelection;
