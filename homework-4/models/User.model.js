const bcrypt = require('bcrypt');
const { Schema, model } = require('mongoose');

const { dataBaseTablesEnum, userRolesEnum } = require('../constants');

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
      default: 15,
      min: 0,
      max: 120,
    },
    role: {
      type: String,
      enum: Object.values(userRolesEnum),
      default: userRolesEnum.USER,
    },
  },
  { timestamps: true, toObject: { virtuals: true }, toJSON: { virtuals: true } }
);

userSchema.virtual('fullInfo').get(function getFullInfo() {
  return `${this.name} - ${this.email}`;
});

// ✅ ПРАВИЛЬНО - Хешувати пароль перед збереженням
userSchema.pre('save', async function () {
  // Якщо пароль не змінювався - пропустити
  if (!this.isModified('password')) {
    return;
  }

  // Хешувати пароль
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Метод для перевірки пароля
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Прибрати пароль з JSON відповіді
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  return user;
};

const User = model(dataBaseTablesEnum.USER, userSchema);

module.exports = User;
