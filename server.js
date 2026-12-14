require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const slotsRoutes = require('./slots');
app.use('/api/slots', slotsRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to Slotify Backend API!');
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully!');

        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log('Slotify server running on port ' + PORT);
        });
    })
    .catch(error => {
        console.log('MongoDB Connection Error:', error.message);
    });
