const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { initiateSTKPush } = require('./mpesa');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Endpoint to initiate M-Pesa payment
app.post('/api/pay', async (req, res) => {
	try {
		const { amount, phone, accountReference, transactionDesc } = req.body;
		if (!amount || !phone) {
			return res.status(400).json({ error: 'Amount and phone are required' });
		}
		const result = await initiateSTKPush({ amount, phone, accountReference, transactionDesc });
		res.json(result);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
