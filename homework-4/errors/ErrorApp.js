class ErrorApp extends Error {
  constructor(status, message, customCode) {
    super(message);

    this.name = this.constructor.name;
    this.status = status;
    this.customCode = customCode;
    this.timestamp = new Date().toISOString();
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      code: this.customCode,
      timestamp: this.timestamp,
      ...(process.env.NODE_ENV === 'development' && { stack: this.stack }),
    };
  }
}

module.exports = ErrorApp;
