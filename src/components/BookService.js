import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
} from '@mui/material';

function BookService() {
  const [formData, setFormData] = useState({
    serviceType: '',
    date: '',
    time: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('bookingInfo', JSON.stringify(formData));
    navigate('/confirmation', { state: formData });
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 6 }}>
        <Typography variant="h5" gutterBottom>
          Book Service
        </Typography>
        <form onSubmit={handleSubmit}>
          <FormControl fullWidth margin="normal" required>
            <InputLabel>Service Type</InputLabel>
            <Select
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
              label="Service Type"
            >
              <MenuItem value="Palki">Palki</MenuItem>
              <MenuItem value="Pony">Pony</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            name="date"
            label="Select Date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            margin="normal"
            InputLabelProps={{ shrink: true }}
            required
          />

          <TextField
            fullWidth
            name="time"
            label="Select Time"
            type="time"
            value={formData.time}
            onChange={handleChange}
            margin="normal"
            InputLabelProps={{ shrink: true }}
            required
          />

          <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
            Book Now
          </Button>
        </form>
      </Paper>
    </Container>
  );
}

export default BookService;
