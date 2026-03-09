const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');

// GET /api/applications
router.get('/', async (req, res) => {
  try {
    const { jobId, employeeId } = req.query;
    let query = {};

    if (jobId) query.jobId = jobId;
    if (employeeId) query.employeeId = employeeId;

    const applications = await Application.find(query)
      .sort({ createdAt: -1 })
      .populate('jobId');

    res.json({ applications });
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// POST /api/applications
router.post('/', async (req, res) => {
  try {
    const { jobId, employeeId, coverLetter, proposedRate, experience } = req.body;

    const existingApplication = await Application.findOne({ jobId, employeeId });
    if (existingApplication) {
      return res.status(400).json({ error: 'You have already applied to this job' });
    }

    const employee = await User.findById(employeeId);
    if (!employee || employee.userType !== 'employee') {
      return res.status(400).json({ error: 'Invalid employee' });
    }

    const job = await Job.findById(jobId);
    if (!job || job.status !== 'active') {
      return res.status(400).json({ error: 'Job not available for applications' });
    }

    const application = await Application.create({
      jobId,
      employeeId,
      employeeName: employee.name,
      employeeEmail: employee.email,
      employeeUniversity: employee.university,
      coverLetter,
      proposedRate,
      experience,
      appliedDate: new Date(),
    });

    await Job.findByIdAndUpdate(jobId, { $inc: { applicationsCount: 1 } });

    res.status(201).json({ application });
  } catch (error) {
    console.error('Create application error:', error);
    res.status(500).json({ error: 'Failed to create application' });
  }
});

// PATCH /api/applications/:id
router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body;

    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    if (application.status !== 'pending') {
      return res.status(400).json({ error: 'Application already processed' });
    }

    application.status = status;
    await application.save();

    res.json({ application });
  } catch (error) {
    console.error('Update application error:', error);
    res.status(500).json({ error: 'Failed to update application' });
  }
});

module.exports = router;
