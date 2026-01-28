require('dotenv').config();
const express = require('express');
const cors = require('cors');

// This must match the export above!
const { initDb } = require('./config/db'); 

const authRoutes = require('./routes/authRoutes');
const serviceRoutes = require('./routes/serviceRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/services', serviceRoutes);

app.get('/', (req, res) => {
    res.send('API is running!');
});

const PORT = process.env.PORT || 5000;

// IMPORTANT: We use an async function to wait for the DB
async function startServer() {
    try {
        await initDb();
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (err) {
        console.error("Critical Error: Database could not initialize", err);
    }
}

startServer();