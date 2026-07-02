const express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');
const validateObjectId = require('../middleware/validateObjectId');

// GET all internships
router.get('/', async (req, res, next) => {
  try {
    const internships = await Internship.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      message: 'Internships fetched successfully',
      data: internships,
    });
  } catch (error) {
    next(error);
  }
});

// GET single internship
router.get('/:id', validateObjectId, async (req, res, next) => {
  try {
    const internship = await Internship.findById(req.params.id);
    if (!internship) {
      return res.status(404).json({ success: false, message: 'Internship not found' });
    }
    res.status(200).json({
      success: true,
      message: 'Internship fetched successfully',
      data: internship,
    });
  } catch (error) {
    next(error);
  }
});

// POST new internship
router.post('/', async (req, res, next) => {
  try {
    const internship = await Internship.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Internship created successfully',
      data: internship,
    });
  } catch (error) {
    next(error);
  }
});

// PUT update internship
router.put('/:id', validateObjectId, async (req, res, next) => {
  try {
    const internship = await Internship.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!internship) {
      return res.status(404).json({ success: false, message: 'Internship not found' });
    }
    res.status(200).json({
      success: true,
      message: 'Internship updated successfully',
      data: internship,
    });
  } catch (error) {
    next(error);
  }
});

// DELETE internship
router.delete('/:id', validateObjectId, async (req, res, next) => {
  try {
    const internship = await Internship.findByIdAndDelete(req.params.id);
    if (!internship) {
      return res.status(404).json({ success: false, message: 'Internship not found' });
    }
    res.status(200).json({
      success: true,
      message: 'Internship deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
