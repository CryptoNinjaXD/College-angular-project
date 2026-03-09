const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  employeeName: {
    type: String,
    required: true,
  },
  employeeEmail: {
    type: String,
    required: true,
  },
  employeeUniversity: {
    type: String,
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected'],
    default: 'pending',
  },
  appliedDate: {
    type: Date,
    default: Date.now,
  },
  coverLetter: {
    type: String,
    required: true,
  },
  proposedRate: {
    type: Number,
    required: true,
    min: 5,
    max: 1000000,
  },
  experience: {
    type: String,
  },
}, {
  timestamps: true,
});

ApplicationSchema.index({ jobId: 1, employeeId: 1 }, { unique: true });

module.exports = mongoose.models.Application || mongoose.model('Application', ApplicationSchema);
