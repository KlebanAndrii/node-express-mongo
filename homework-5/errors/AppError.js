class AppError extends Error {
  constructor(status, message, customCode, details = null) {
    super(message);

    this.name = this.constructor.name;
    this.status = status;
    this.customCode = customCode;
    this.details = details;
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
      ...(this.details && { details: this.details }),
      ...(process.env.NODE_ENV === 'development' && { stack: this.stack }),
    };
  }
}

module.exports = AppError;
