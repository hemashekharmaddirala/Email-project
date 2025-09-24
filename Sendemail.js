const express = require('express');
const nodemailer = require('nodemailer');
const mongoose=require('mongoose')
const app = express();
app.use(express.json());

const PORT = 5000;
mongoose.connect('mongodb+srv://Maddirala:abcd123@cluster0.bvk8aa0.mongodb.net/Maddirala')
.then(()=>{
  console.log('mongo db connected successfully')
})
.catch((error)=>{
  console.log(error)
})

app.post('/send-email', (req, res) => {
  console.log('Recieved request:',req.body)
  const { subject,body, recipient } = req.body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: "shekharhema208@gmail.com",
      pass: "glub xfhp soem khia"
    }
  });

  const mailOptions = {
    from: 'shekharhema208@gmail.com',
    to: 'maddiralajayakrishna06@gmail.com',
    subject,
    text: 'this is text email'
  };

  transporter.sendMail(mailOptions, function(error, info) {
    if (error) {
      console.error('Email error:',error)
      res.status(200).send('error sending email');
    } else {
      console.log('Email sent: ' + info.response);
      res.status(200).send('email sent successfully');
    }
  });
});

app.listen(PORT, () => {
  console.log('Server running on port ${PORT}');
});