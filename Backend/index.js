const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const scrapeRoutes = require('./routes/scrapeBooks');

const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect(
    'mongodb+srv://Sai__User:YQGuOFlMcNdTSEjM@cluster0.rpxfnvt.mongodb.net/BookManagement'
  )
  .then(() => {
    console.log('Connected to Database');
  })
  .catch(() => {
    console.log('Connection failed');
  });

app.use('/api', authRoutes);

app.use('/api/books', scrapeRoutes);

app.listen(5000, () => console.log('Server running on port 5000'));
