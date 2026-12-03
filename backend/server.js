import 'dotenv/config.js';
import express from 'express';
import connectDB from './config/connection.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'ProTasker API running!' });
});

const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`);
  });
});
