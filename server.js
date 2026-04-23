const express = require('express');
const mongoose = require('mongoose');
const app = express();
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const cors = require('cors');
const studentRoutes = require('./routes/studentRoutes');
app.use(cors());

dotenv.config();


app.use(bodyParser.json());
app.use(express.json());

app.use('/api/students', studentRoutes);

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017';
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGO_URL)
.then(() => {
    console.log('Connected to MongoDB successfully');
})
.catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});


app.listen(PORT, () => {
    console.log(`Server successfully is running on port ${PORT}`);
});