const { Schema, model } = require('mongoose');
const { modelNames } = require('../constants');

const oauthSchema = new Schema(
  {
    accessToken: {
      type: String,
      require: true,
    },
    refreshToken: {
      type: String,
      require: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      require: true,
      ref: modelNames.USER,
    },
  },
  { timestamps: true, toObject: { virtuals: true }, toJSON: { virtuals: true, versionKey: false } }
);

oauthSchema.pre('find', function () {
  this.populate('user');
});
oauthSchema.pre('findOne', function () {
  this.populate('user');
});

module.exports = model(modelNames.OAUTH, oauthSchema);
