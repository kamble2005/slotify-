const express = require('express');
const router = express.Router();
const Slot = require('./models/Slot');

// GET all slots
router.get('/', async (req, res) => {
    try {
        const slots = await Slot.find();
        res.status(200).json({
            success: true,
            data: slots
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET slot by ID
router.get('/:id', async (req, res) => {
    try {
        const slot = await Slot.findById(req.params.id);
        if (!slot) return res.status(404).json({ message: 'Slot not found' });
        res.status(200).json({ success: true, data: slot });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// POST create slot
router.post('/', async (req, res) => {
    try {
        const { name, date, time } = req.body;
        if (!name || !date || !time) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const slot = await Slot.create({ name, date, time });
        res.status(201).json({ success: true, data: slot });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT update slot
router.put('/:id', async (req, res) => {
    try {
        const slot = await Slot.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!slot) return res.status(404).json({ message: 'Slot not found' });
        res.status(200).json({ success: true, data: slot });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE slot
router.delete('/:id', async (req, res) => {
    try {
        const slot = await Slot.findByIdAndDelete(req.params.id);
        if (!slot) return res.status(404).json({ message: 'Slot not found' });
        res.status(200).json({ success: true, data: slot });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
