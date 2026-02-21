const { Schema, model } = require('mongoose');
const { modelNames, roles } = require('../constants');

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },
    age: {
      type: Number,
      default: 18,
      min: 0,
      max: 120,
    },
    role: {
      type: String,
      enum: Object.values(roles),
      default: roles.USER,
    },
  },
  {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: { virtuals: true, versionKey: false },
  }
);

module.exports = model(modelNames.USER, userSchema);
