

import express from 'express';
import mongoose from 'mongoose';

import User from '../models/User.js';
import Scheme from '../models/Scheme.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET USER PROFILE
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password');

    res.json({
      success: true,
      data: user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// UPDATE USER PROFILE
router.put('/profile', protect, async (req, res) => {
  try {
    const {
      name,
      phone,
      state,
      userType,
      categoryDetails
    } = req.body;

    const user = await User.findById(req.user._id);

    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (state !== undefined) user.state = state;
    if (userType !== undefined) user.userType = userType;
    if (categoryDetails !== undefined) {
      user.categoryDetails = categoryDetails;
    }

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        state: user.state,
        userType: user.userType,
        categoryDetails: user.categoryDetails
      }
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// APPLY FOR A SCHEME
router.post('/applications/:schemeId', protect, async (req, res) => {
  try {
    const { schemeId } = req.params;

    if (!mongoose.isValidObjectId(schemeId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid scheme ID'
      });
    }

    const scheme = await Scheme.findOne({
      _id: schemeId,
      isActive: true
    });

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: 'Scheme not found or inactive'
      });
    }

    const user = await User.findById(req.user._id);

    const alreadyApplied = user.appliedSchemes.some(
      (application) =>
        application.schemeId.toString() === schemeId
    );

    if (alreadyApplied) {
      return res.status(409).json({
        success: false,
        message: 'You have already applied for this scheme'
      });
    }

    user.appliedSchemes.push({
      schemeId,
      status: 'Pending'
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: 'Scheme application submitted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// VIEW USER APPLICATIONS
router.get('/applications', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('appliedSchemes')
      .populate('appliedSchemes.schemeId');

    res.json({
      success: true,
      count: user.appliedSchemes.length,
      data: user.appliedSchemes
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
