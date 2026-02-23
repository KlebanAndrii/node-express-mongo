const { emailActions } = require('../constants');

module.exports = {
  [emailActions.WELCOME]: {
    templateName: 'welcome',
    subject: 'Welcome',
    text: 'Welcome to our site!',
  },
  [emailActions.PASSWORD_CHANGED]: {
    templateName: 'passwordChanged',
    subject: 'Password changed',
    text: 'Your password has been changed.',
  },
};
