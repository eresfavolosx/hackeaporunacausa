const express = require('express');
const app = express();
const mongoose = require('mongoose');
const api = require('./routes');
const cors = require('cors');

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/hackporunacausa';
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:8080,http://localhost:3000,https://hackea.novu.works')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

// Middlewares

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  }
}));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/', api);

if (require.main === module) {
  const port = process.env.PORT || 3000;
  mongoose.connect(mongoUri)
    .then(() => app.listen(port, () => console.log('Listening on port', port)))
    .catch(() => {
      console.error('Database unavailable. Check MONGODB_URI and retry.');
      process.exitCode = 1;
    });
}

module.exports = app;
