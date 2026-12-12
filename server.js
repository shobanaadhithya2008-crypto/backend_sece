require('dotenv').config();

const express = require('express');
const app = express();

const connection = require('./config/db');

const port = process.env.PORT || 3000;

const required = [
    'MONGODBURL',
    'GMAILUSER',
    'GMAILPASS'
];

const missing = required.filter((key) => !process.env[key]);

if (missing.length) {
    console.error(`Missing environment variables: ${missing.join(', ')}`);
    process.exit(1);
}

app.use(express.json());

// Connect to MongoDB
connection()
    .then(() => {
        console.log('MongoDB connected successfully');

        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    })
    .catch((error) => {
        console.error('Server startup failed:', error);
        process.exit(1);
    });