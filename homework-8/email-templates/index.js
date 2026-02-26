const { emailActions } = require('../constants');

module.exports = {
  [emailActions.REGISTER]: {
    templateName: 'register',
    subject: 'Registration Successful',
  },
  [emailActions.LOGIN]: {
    templateName: 'login',
    subject: 'Welcome to Our Service',
  },
  [emailActions.LOGOUT]: {
    templateName: 'logout',
    subject: 'You have been logged out',
  },
  [emailActions.REFRESH]: {
    templateName: 'refresh',
    subject: 'Session Refreshed',
  },
  [emailActions.UPDATE_USER]: {
    templateName: 'update-user',
    subject: 'Profile Updated',
  },
  [emailActions.UPDATE_PASSWORD]: {
    templateName: 'update-password',
    subject: 'Password Changed',
  },
  [emailActions.DELETE_USER]: {
    templateName: 'delete-user',
    subject: 'Account Deleted',
  },
};
