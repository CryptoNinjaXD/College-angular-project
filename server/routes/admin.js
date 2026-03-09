const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

async function verifyAdmin(adminId) {
  if (!adminId) return false;
  try {
    const user = await User.findById(adminId).select('role');
    return user?.role === 'admin';
  } catch { return false; }
}

// GET /api/admin/stats
router.get('/stats', async (req, res) => {
  try {
    const adminId = req.headers['x-admin-id'];
    if (!(await verifyAdmin(adminId))) {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const [
      totalUsers,
      totalEmployees,
      totalEmployers,
      verifiedEmployers,
      totalJobs,
      activeJobs,
      completedJobs,
      totalApplications,
      pendingApplications,
    ] = await Promise.all([
      User.countDocuments({ role: { $ne: 'admin' } }),
      User.countDocuments({ userType: 'employee', role: { $ne: 'admin' } }),
      User.countDocuments({ userType: 'employer', role: { $ne: 'admin' } }),
      User.countDocuments({ userType: 'employer', verified: true, role: { $ne: 'admin' } }),
      Job.countDocuments(),
      Job.countDocuments({ status: 'active' }),
      Job.countDocuments({ status: 'completed' }),
      Application.countDocuments(),
      Application.countDocuments({ status: 'pending' }),
    ]);

    const recentUsers = await User.find({ role: { $ne: 'admin' } })
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(5);

    const recentJobs = await Job.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      stats: {
        totalUsers,
        totalEmployees,
        totalEmployers,
        verifiedEmployers,
        totalJobs,
        activeJobs,
        completedJobs,
        totalApplications,
        pendingApplications,
      },
      recentUsers,
      recentJobs,
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ error: 'Failed to fetch admin stats' });
  }
});

// GET /api/admin/users
router.get('/users', async (req, res) => {
  try {
    const adminId = req.headers['x-admin-id'];
    if (!(await verifyAdmin(adminId))) {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const { search, userType } = req.query;
    const query = { role: { $ne: 'admin' } };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    if (userType) {
      query.userType = userType;
    }

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 });

    res.json({ users });
  } catch (error) {
    console.error('Admin users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// PATCH /api/admin/users/:id
router.patch('/users/:id', async (req, res) => {
  try {
    const adminId = req.headers['x-admin-id'];
    if (!(await verifyAdmin(adminId))) {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Admin update user error:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// DELETE /api/admin/users/:id
router.delete('/users/:id', async (req, res) => {
  try {
    const adminId = req.headers['x-admin-id'];
    if (!(await verifyAdmin(adminId))) {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const id = req.params.id;

    await Job.deleteMany({ employerId: id });
    await Application.deleteMany({ employeeId: id });
    await User.findByIdAndDelete(id);

    res.json({ message: 'User and related data deleted successfully' });
  } catch (error) {
    console.error('Admin delete user error:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// GET /api/admin/jobs
router.get('/jobs', async (req, res) => {
  try {
    const adminId = req.headers['x-admin-id'];
    if (!(await verifyAdmin(adminId))) {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const { search, status } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { employerName: { $regex: search, $options: 'i' } },
      ];
    }

    if (status) {
      query.status = status;
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });

    res.json({ jobs });
  } catch (error) {
    console.error('Admin jobs error:', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// PATCH /api/admin/jobs/:id
router.patch('/jobs/:id', async (req, res) => {
  try {
    const adminId = req.headers['x-admin-id'];
    if (!(await verifyAdmin(adminId))) {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json({ job });
  } catch (error) {
    console.error('Admin update job error:', error);
    res.status(500).json({ error: 'Failed to update job' });
  }
});

// DELETE /api/admin/jobs/:id
router.delete('/jobs/:id', async (req, res) => {
  try {
    const adminId = req.headers['x-admin-id'];
    if (!(await verifyAdmin(adminId))) {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const id = req.params.id;

    await Application.deleteMany({ jobId: id });
    await Job.findByIdAndDelete(id);

    res.json({ message: 'Job and related applications deleted successfully' });
  } catch (error) {
    console.error('Admin delete job error:', error);
    res.status(500).json({ error: 'Failed to delete job' });
  }
});

module.exports = router;
