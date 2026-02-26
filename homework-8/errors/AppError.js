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
}

module.exports = AppError;
