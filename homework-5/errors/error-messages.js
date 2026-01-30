module.exports = {
  RECORD_NOT_FOUND: {
    message: 'Record not found',
    code: '404.0',
  },
  WRONG_EMAIL: {
    message: 'Email not valid',
    code: '400.0',
  },
  WRONG_PASSWORD: {
    message: 'Wrong password',
    code: '400.1',
  },
  INVALID_OLD_PASSWORD: {
    message: 'Old password is incorrect',
    code: '400.5',
  },
  NEW_PASSWORD_SAME_AS_OLD: {
    message: 'New password is the same as the old password',
    code: '400.6',
  },
  VALIDATION_ERROR: {
    message: 'Validation error',
    code: '400.4',
  },
  USER_NOT_FOUND: {
    message: 'User not found',
    code: '404.1',
  },
  USER_ALREADY_EXISTS: {
    message: 'User with this email already exists',
    code: '400.2',
  },
  UNAUTHORIZED: {
    message: 'Unauthorized, please login',
    code: '401.0',
  },
  TOKEN_EXPIRED: {
    message: 'Authentication token has expired',
    code: '401.1',
  },
  TOKEN_INVALID: {
    message: 'Invalid authentication token',
    code: '401.2',
  },
  TOKEN_REVOKED: {
    status: '401.3',
    message: 'Token has been revoked. Please login again',
  },
  NOT_FOUND: {
    message: 'Resource not found',
    code: '404.0',
  },
  INVALID_INPUT: {
    message: 'Invalid input provided',
    code: '400.3',
  },
  INTERNAL_ERROR: {
    message: 'Internal server error',
    code: '500.0',
  },
};
