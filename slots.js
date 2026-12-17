const express = require('express');
const router = express.Router();

const Slot = require('./models/slot');

// GET - All Slots
router.get('/', async (req, res) => {
    try {
        const slots = await Slot.find();

        res.status(200).json({
            success: true,
            message: 'All slots fetched successfully',
            data: slots
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// GET - Slot by ID
router.get('/:id', async (req, res) => {
    try {
        const slot = await Slot.findById(req.params.id);

        if (!slot) {
            return res.status(404).json({
                success: false,
                message: 'Slot not found'
            });
        }

        res.status(200).json({
            success: true,
            data: slot
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// POST - Create Slot
router.post('/', async (req, res) => {
    try {
        const { name, date, time } = req.body;

        if (!name || !date || !time) {
            return res.status(400).json({
                success: false,
                message: 'Name, date and time are required'
            });
        }

        const newSlot = await Slot.create({
            name,
            date,
            time
        });

        res.status(201).json({
            success: true,
            message: 'Slot created successfully',
            data: newSlot
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// PUT - Update Slot
router.put('/:id', async (req, res) => {
    try {
        const { name, date, time } = req.body;

        if (!name || !date || !time) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const updatedSlot = await Slot.findByIdAndUpdate(
            req.params.id,
            { name, date, time },
            { new: true, runValidators: true }
        );

        if (!updatedSlot) {
            return res.status(404).json({
                success: false,
                message: 'Slot not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Slot updated successfully',
            data: updatedSlot
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// DELETE - Delete Slot
router.delete('/:id', async (req, res) => {
    try {
        const deletedSlot = await Slot.findByIdAndDelete(req.params.id);

        if (!deletedSlot) {
            return res.status(404).json({
                success: false,
                message: 'Slot not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Slot deleted successfully',
            data: deletedSlot
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;