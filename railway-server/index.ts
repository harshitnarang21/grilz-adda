import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { handleWhatsAppMessage } from './botRouter';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.post('/webhook', async (req, res) => {
  try {
    await handleWhatsAppMessage(req.body);
    res.status(200).send('OK');
  } catch (err) {
    console.error('Webhook error:', err);
    res.status(500).send('Internal Server Error');
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Railway WhatsApp Server running on port ${PORT}`));
