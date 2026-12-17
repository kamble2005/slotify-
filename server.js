require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// Import slots routes
const slotsRoutes = require('./slots');

// Connect routes
app.use('/api/slots', slotsRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to Slotify Backend API!');
});

// MongoDB Connection
// mongoose.connect(process.env.MONGO_URI)
//     .then(() => {
//         console.log('MongoDB Connected Successfully!');

//         const PORT = process.env.PORT || 3000;

//         app.listen(PORT, () => {
//             console.log('Slotify server running on port ' + PORT);
//         });
//     })
//     .catch((err) => {
//   console.log("ERROR NAME:", err.name);
//   console.log("ERROR MESSAGE:", err.message);
// });

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.log("ERROR: MONGO_URI not found in .env file");
    process.exit(1);
}

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Slotify server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.log("ERROR NAME:", err.name);
        console.log("ERROR MESSAGE:", err.message);
    });