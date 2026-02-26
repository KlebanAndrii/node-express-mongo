const nodemailer = require('nodemailer');
const EmailTemplates = require('email-templates');
const path = require('path');
const templateInfo = require('../email-templates');
const { constant } = require('../constants');

const templatesParser = new EmailTemplates({
  views: {
    root: path.join(__dirname, '../email-templates'),
  },
});

const transport = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: constant.SMTP_EMAIL,
    pass: constant.SMTP_PASSWORD,
  },
});

const sendMail = async (email, action, context = {}) => {
  const templateToSend = templateInfo[action];

  if (!templateToSend) {
    throw new Error('Template not found');
  }

  const html = await templatesParser.render(templateToSend.templateName, context);

  const mailOptions = {
    from: constant.SMTP_EMAIL,
    to: email,
    subject: templateToSend.subject,
    html,
  };
  return transport.sendMail(mailOptions);
};

module.exports = { sendMail };
