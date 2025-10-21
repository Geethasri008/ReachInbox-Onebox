import * as imaps from 'imap-simple';

const config = {
  imap: {
    user: process.env.IMAP_USER,
    password: process.env.IMAP_PASS,
    host: process.env.IMAP_HOST,
    port: Number(process.env.IMAP_PORT),
    tls: true,
    authTimeout: 3000
  }
};

export async function fetchEmails() {
  try {
    const connection = await imaps.connect(config);
    await connection.openBox('INBOX');

    const searchCriteria = ['ALL'];
    const fetchOptions = { bodies: ['HEADER.FIELDS (FROM TO SUBJECT DATE)'], struct: true };

    const messages = await connection.search(searchCriteria, fetchOptions);

    messages.forEach(msg => {
      const header = msg.parts[0].body;
      console.log(`From: ${header.from}`);
      console.log(`Subject: ${header.subject}`);
      console.log(`Date: ${header.date}`);
      console.log('--------------------------');
    });

    await connection.end();
  } catch (err) {
    console.error('Error fetching emails:', err);
  }
}
