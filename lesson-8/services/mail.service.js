const nodemailer = require('nodemailer');
const path = require('path');
const EmailTemplates = require('email-templates');
const { SMTP_EMAIL, SMTP_PASSWORD } = require('../constants/constant');
const templateInfo = require('../email-templates');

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
    user: SMTP_EMAIL,
    pass: SMTP_PASSWORD,
  },
});

const sendMail = async (userMail, action, context = {}) => {
  const templateToSend = templateInfo[action];

  if (!templateToSend) {
    throw new Error('Template not found');
  }

  const html = await templatesParser.render(templateToSend.templateName, context);

  return transport.sendMail({
    from: `"No Reply" <${SMTP_EMAIL}>`,
    to: userMail,
    subject: templateToSend.subject,
    text: templateToSend.text,
    html,
  });
};

module.exports = { sendMail };
