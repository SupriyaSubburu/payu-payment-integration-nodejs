const express = require('express');
const app = express();
const port = 3000; // must match Postman

app.use(express.json());

// Example endpoint
app.post('/payu/create-payment', async (req, res) => {
  const PayUGateway = require('./payment/PayUGateway');
  const payu = new PayUGateway();
  try {
    const response = await payu.processPayment(req.body);
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));