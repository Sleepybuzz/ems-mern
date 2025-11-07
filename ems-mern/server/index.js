const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/ems';

// Connect to MongoDB
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err.message));

// Employee routes
const employeeRouter = require('./routes/employees');
app.use('/api/employees', employeeRouter);

app.get('/', (req, res) => res.send('Employee Management System API is running'));

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
