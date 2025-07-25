import React from 'react';
import { Container, Typography, Paper, Box, Divider, Button } from '@mui/material';
import { Link } from 'react-router-dom';

function ConfirmationPage() {
  const customerInfo = JSON.parse(localStorage.getItem('customerInfo'));
  const destination = localStorage.getItem('destination');
  const bookingInfo = JSON.parse(localStorage.getItem('bookingInfo'));

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 6 }}>
        <Typography variant="h5" gutterBottom>
          Booking Confirmed ✅
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle1"><strong>Name:</strong> {customerInfo?.name}</Typography>
          <Typography variant="subtitle1"><strong>Age:</strong> {customerInfo?.age}</Typography>
          <Typography variant="subtitle1"><strong>Contact:</strong> {customerInfo?.contact}</Typography>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle1"><strong>Destination:</strong> {destination}</Typography>
          <Typography variant="subtitle1"><strong>Service:</strong> {bookingInfo?.serviceType}</Typography>
          <Typography variant="subtitle1"><strong>Date:</strong> {bookingInfo?.date}</Typography>
          <Typography variant="subtitle1"><strong>Time:</strong> {bookingInfo?.time}</Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Button variant="contained" component={Link} to="/" color="primary">
          Back to Home
        </Button>
      </Paper>
    </Container>
  );
}

export default ConfirmationPage;
