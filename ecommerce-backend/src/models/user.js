// src/models/user.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { isEmail, isMobilePhone } = require('validator');
const { AuthenticationError } = require('../errors/errors.js');
const logger = require('../logger/logger');
const JWT_SECRET = require('../config/environment.js').JWT_SECRET;
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    validate: [isEmail, 'Invalid email format']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [8, 'Password must be at least 8 characters long'],
    trim: true
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  surname: {
    type: String,
    required: [true, 'Surname is required'],
    trim: true,
  },
  address: {
    street: String,
    city: String,
    state: String,
    country: String,
    zip: String,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    validate: [isMobilePhone, 'Invalid phone number format'],
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  orderHistory: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  }],
  tokens: [{
    token: {
      type: String,
      required: true
    }
  }]
}, {
  timestamps: true
});

userSchema.methods.generateAuthToken = async function() {
  const user = this;
  const token = jwt.sign({ _id: user._id.toString(), type: 'user' }, JWT_SECRET, { expiresIn: '35d' });
  user.tokens = user.tokens.concat({ token });
  await user.save();
  return token;
};

userSchema.methods.toJSON = function () {
  const user = this;
  const userObject = user.toObject();

  delete userObject.password;

  return userObject;
};

userSchema.statics.findByCredentials = async (email, password) => {
  logger.verbose(`User.findByCredentials called with email: ${email}`);
  const user = await User.findOne({ email });
  if (!user) {
    throw new AuthenticationError('Kullanıcı ismi yada şifresi yanlış');
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AuthenticationError('Kullanıcı ismi yada şifresi yanlış');
  }
  logger.verbose(`User with email ${email} found and returned by User.findByCredentials`);
  return user;
};

userSchema.pre('save', async function (next) {
  const user = this;
  if (user.isModified('password')) {
    user.password = await bcrypt.hash(user.password, 12);
    logger.verbose(`User ${user.name} password hashed and saved`);
  }
  next();
});

const User = mongoose.model('User', userSchema);

module.exports = User;
