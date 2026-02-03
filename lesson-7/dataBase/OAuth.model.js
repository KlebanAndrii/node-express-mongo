const { Schema, model } = require('mongoose');
const { DataBaseTablesEnum } = require('../constants');

const oAuthSchema = new Schema(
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
      ref: DataBaseTablesEnum.USER,
    },
  },
  { timestamps: true, toObject: { virtuals: true }, toJSON: { virtuals: true } }
);

oAuthSchema.pre('find', function () {
  this.populate('user');
});
oAuthSchema.pre('findOne', function () {
  this.populate('user');
});

module.exports = model(DataBaseTablesEnum.O_AUTH, oAuthSchema);
