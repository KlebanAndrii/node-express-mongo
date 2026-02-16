const { Schema, model } = require('mongoose');

const { Roles, EntityTypes } = require('../constants');

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    age: {
      type: Number,
      default: 15,
    },
    role: {
      type: String,
      enum: Object.values(Roles),
      default: Roles.USER,
    },
  },
  {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: { virtuals: true },
  }
);

userSchema.virtual('Full info').get(function () {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    age: this.age,
    role: this.role,
  };
});

module.exports = model(EntityTypes.USER, userSchema);
