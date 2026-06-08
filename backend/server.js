const express = require('express');
const cors = require('cors');
const ethPriceRouter = require('./routes/ethPrice');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}));
app.use(express.json());

// routes
app.use('/api/eth-price', ethPriceRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});
