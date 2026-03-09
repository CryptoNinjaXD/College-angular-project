const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  userType: {
    type: String,
    enum: ['employee', 'employer'],
    required: true,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  university: {
    type: String,
    required: function () { return this.userType === 'employee'; }
  },
  skills: [{
    type: String,
  }],
  rating: {
    type: Number,
    min: 0,
    max: 5,
  },
  completedJobs: {
    type: Number,
    default: 0,
  },
  company: {
    type: String,
    required: function () { return this.userType === 'employer'; }
  },
  verified: {
    type: Boolean,
    default: false,
  },
  totalHired: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.models.User || mongoose.model('User', UserSchema);
