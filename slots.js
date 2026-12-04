const express = require('express');

const router = express.Router();

// Temporary storage
let slots = [];

// GET API - Get all slots
router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'All slots fetched successfully',
        data: slots
    });
});

// GET slot by ID
router.get('/:id', (req, res) => {
    const id = Number(req.params.id);

    const slot = slots.find(s => s.id === id);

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
});

// POST API - Create new slot
router.post('/', (req, res) => {

    const { name, date, time } = req.body;

    // Validation
    if (!name || !date || !time) {
        return res.status(400).json({
            success: false,
            message: 'Name, date and time are required'
        });
    }

    const newSlot = {
        id: Date.now(),
        name: name,
        date: date,
        time: time
    };

    slots.push(newSlot);

    res.status(201).json({
        success: true,
        message: 'Slot created successfully',
        data: newSlot
    });
});
// PUT API - Update a slot
router.put('/:id', (req, res) => {

    const slotId = Number(req.params.id);

    const { name, date, time } = req.body;

    const slot = slots.find(s => s.id === slotId);

    if (!slot) {
        return res.status(404).json({
            success: false,
            message: 'Slot not found'
        });
    }

    if (!name || !date || !time) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required'
        });
    }

    slot.name = name;
    slot.date = date;
    slot.time = time;

    res.status(200).json({
        success: true,
        message: 'Slot updated successfully',
        data: slot
    });
});

// DELETE API - Delete a slot
router.delete('/:id', (req, res) => {

    const slotId = Number(req.params.id);

    const index = slots.findIndex(
        s => s.id === slotId
    );

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'Slot not found'
        });
    }

    const deletedSlot = slots.splice(index, 1);

    res.status(200).json({
        success: true,
        message: 'Slot deleted successfully',
        data: deletedSlot[0]
    });
});
module.exports = router;