const express = require('express');

const app = express();

app.use(express.json());

// Import slots routes
const slotsRoutes = require('./models/Slot');

// Connect routes
app.use('/api/slots', slotsRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to Slotify Backend API!');
});

// Server port
const PORT = 3000;

// Start server
app.listen(PORT, () => {
    console.log('Slotify server running on port ' + PORT);
});
