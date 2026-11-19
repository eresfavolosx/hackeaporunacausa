const express = require('express');
const bodyParser = require('body-parser');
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

mongoose.connect(mongoUri, (err) => {
  if (err) {
    console.error(`Connection to database failed, ${err}`);
    return;
  }
  console.log('Database connection established');
});

mongoose.Promise = global.Promise;

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  }
}));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use('/', api);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`App listening on port: ${port}`));
