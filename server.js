const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();

const PORT = process.env.PORT || 3000;

// Force verified Brevo sender
const TO_EMAIL = 'allahdittaca@gmail.com';
const SENDER_EMAIL = 'allahdittaca@gmail.com';
const SENDER_NAME = 'Portfolio Contact';

const BREVO_API_KEY = process.env.BREVO_API_KEY;

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(__dirname));

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be filled.'
      });
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email address.'
      });
    }

    if (message.trim().length < 20) {
      return res.status(400).json({
        success: false,
        message: 'Message must be at least 20 characters.'
      });
    }

    if (!BREVO_API_KEY) {
      return res.status(500).json({
        success: false,
        message: 'Brevo API key missing.'
      });
    }

    const htmlContent = `
    <div style="font-family:Arial">
      <h2>New Portfolio Contact Message</h2>
      <p><b>Name:</b> ${name}</p>
      <p><b>Email:</b> ${email}</p>
      <p><b>Phone:</b> ${phone || '-'}</p>
      <p><b>Subject:</b> ${subject}</p>
      <hr>
      <p><b>Message:</b></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
    </div>
    `;

    const textContent = `
New Portfolio Contact Message

Name: ${name}
Email: ${email}
Phone: ${phone || '-'}
Subject: ${subject}

Message:
${message}
`;

    const response = await axios.post(
      'https://api.brevo.com/v3/smtp/email',
      {
        sender: {
          email: SENDER_EMAIL,
          name: SENDER_NAME
        },

        to: [
          {
            email: TO_EMAIL,
            name: 'Abdul Muneeb'
          }
        ],

        replyTo: {
          email: email,
          name: name
        },

        subject: `[Portfolio] ${subject}`,
        htmlContent: htmlContent,
        textContent: textContent
      },
      {
        headers: {
          'api-key': BREVO_API_KEY,
          'Content-Type': 'application/json'
        }
      }
    );


    console.log(
      `Email sent from ${SENDER_EMAIL} | Subject: ${subject} | Brevo ID: ${response.data.messageId}`
    );


    res.json({
      success: true,
      message: 'Message sent successfully!'
    });


  } catch (error) {

    console.log(
      'Brevo Error:',
      error.response?.data || error.message
    );

    res.status(500).json({
      success: false,
      message: 'Email sending failed.'
    });
  }
});


app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);
  console.log(`Sender: ${SENDER_EMAIL}`);
  console.log(`Receiver: ${TO_EMAIL}`);
  console.log(`Brevo Key: ${BREVO_API_KEY ? 'Loaded' : 'Missing'}`);

});