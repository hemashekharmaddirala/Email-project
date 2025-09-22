const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'shekharhema208@gmail.com',
    pass: 'loii bzxm qhgn fizt' 
  }
});

function sendMail(to, sub, msg) {
  transporter.sendMail({
    to: to,
    subject: sub,
    html: msg
  })
  .then(() => console.log('email sent'))
  .catch(err => console.error('Error sending email:', err));
}

sendMail('shekharhema208@gmail.com', "this is subject", "this is message");