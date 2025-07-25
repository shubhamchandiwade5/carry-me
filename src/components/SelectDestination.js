import React, { useState } from 'react';
import { Container, Typography, Box, Paper, FormControl, InputLabel, Select, MenuItem, Button } from '@mui/material';

function SelectDestination() {
  const [destination, setDestination] = useState('');

  const handleChange = (e) => {
    setDestination(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('destination', destination);
    alert(`Destination selected: ${destination}`);
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 6 }}>
        <Typography variant="h5" gutterBottom>
          Select Destination
        </Typography>
        <form onSubmit={handleSubmit}>
          <FormControl fullWidth margin="normal" required>
            <InputLabel>Destination</InputLabel>
            <Select value={destination} onChange={handleChange} label="Destination">
              <MenuItem value="Kedarnath">Kedarnath</MenuItem>
              <MenuItem value="Vaishno Devi">Vaishno Devi</MenuItem>
              <MenuItem value="Amarnath">Amarnath</MenuItem>
              <MenuItem value="Badrinath">Badrinath</MenuItem>
            </Select>
          </FormControl>
          <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
            Confirm
          </Button>
        </form>
      </Paper>
    </Container>
  );
}

export default SelectDestination;
