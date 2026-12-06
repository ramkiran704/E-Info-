
import express from 'express';
import mongoose from 'mongoose';

import Scheme from '../models/Scheme.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET ALL ACTIVE SCHEMES
router.get('/', async (req, res) => {
  try {
    const schemes = await Scheme.find({ isActive: true })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: schemes.length,
      data: schemes
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET SCHEMES BY CATEGORY
router.get('/category/:categoryKey', async (req, res) => {
  try {
    const categoryKey = req.params.categoryKey.toLowerCase();

    const schemes = await Scheme.find({
      categoryKey,
      isActive: true
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      category: categoryKey,
      count: schemes.length,
      data: schemes
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET SINGLE SCHEME
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid scheme ID'
      });
    }

    const scheme = await Scheme.findOne({
      _id: req.params.id,
      isActive: true
    });

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: 'Scheme not found'
      });
    }

    res.json({
      success: true,
      data: scheme
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ADD NEW SCHEME - ADMIN ONLY
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const scheme = await Scheme.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Scheme created successfully',
      data: scheme
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// UPDATE SCHEME - ADMIN ONLY
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid scheme ID'
      });
    }

    const scheme = await Scheme.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: 'Scheme not found'
      });
    }

    res.json({
      success: true,
      message: 'Scheme updated successfully',
      data: scheme
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// DELETE SCHEME - ADMIN ONLY
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid scheme ID'
      });
    }

    const scheme = await Scheme.findByIdAndDelete(req.params.id);

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: 'Scheme not found'
      });
    }

    res.json({
      success: true,
      message: 'Scheme deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
