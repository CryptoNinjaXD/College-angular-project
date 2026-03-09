const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const User = require('../models/User');

// GET /api/jobs
router.get('/', async (req, res) => {
  try {
    const { employerId, status } = req.query;
    let query = {};

    if (employerId) query.employerId = employerId;
    if (status) query.status = status;

    const jobs = await Job.find(query).sort({ createdAt: -1 });
    res.json({ jobs });
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// GET /api/jobs/:id
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.json({ job });
  } catch (error) {
    console.error('Get job error:', error);
    res.status(500).json({ error: 'Failed to fetch job' });
  }
});

// POST /api/jobs
router.post('/', async (req, res) => {
  try {
    const { employerId, ...jobData } = req.body;

    const employer = await User.findById(employerId);
    if (!employer || employer.userType !== 'employer') {
      return res.status(400).json({ error: 'Invalid employer' });
    }

    const job = await Job.create({
      ...jobData,
      employerId,
      employerName: employer.name,
      company: employer.company,
      postedDate: new Date(),
    });

    res.status(201).json({ job });
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({ error: 'Failed to create job' });
  }
});

// PATCH /api/jobs/:id
router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    if (status) job.status = status;
    await job.save();

    res.json({ job });
  } catch (error) {
    console.error('Update job error:', error);
    res.status(500).json({ error: 'Failed to update job' });
  }
});

module.exports = router;
