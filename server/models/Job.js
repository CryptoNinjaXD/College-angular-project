const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  requirements: {
    type: String,
    default: '',
  },
  company: {
    type: String,
    required: true,
  },
  employerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  employerName: {
    type: String,
    required: true,
  },
  budget: {
    type: Number,
    required: true,
    min: 5,
    max: 1000000,
  },
  budgetType: {
    type: String,
    enum: ['fixed', 'hourly'],
    default: 'fixed',
  },
  duration: {
    type: String,
    required: true,
  },
  skills: [{
    type: String,
  }],
  applicationsCount: {
    type: Number,
    default: 0,
  },
  postedDate: {
    type: Date,
    default: Date.now,
  },
  deadline: {
    type: Date,
    default: function () {
      return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    }
  },
  status: {
    type: String,
    enum: ['active', 'closed', 'completed', 'draft'],
    default: 'active',
  },
  category: {
    type: String,
    required: true,
  },
  experienceLevel: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: true,
  },
  locationType: {
    type: String,
    enum: ['remote', 'on-site', 'hybrid'],
    default: 'remote',
  },
  employeesNeeded: {
    type: Number,
    default: 1,
    min: 1,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.models.Job || mongoose.model('Job', JobSchema);
