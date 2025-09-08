const express = require('express');
const dotenv = require('dotenv');
const userRoutes = require('./routes/userRoutes');
const cors = require('cors');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// API routes only (murni backend)
app.use('/api/users', userRoutes);

app.listen(port, '0.0.0.0', () => {
  console.log(`Backend API berjalan di http://0.0.0.0:${port}`);
});
