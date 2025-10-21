import express from 'express';
import dotenv from 'dotenv';
import { fetchEmails } from './emailService';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('ReachInbox Onebox is running!');
});

app.get('/fetch-emails', async (req, res) => {
  await fetchEmails();
  res.send('Emails fetched! Check console for details.');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
