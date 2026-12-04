import express from 'express';
import Aircraft from './aircraftModel';
import asyncHandler from 'express-async-handler';

// Based on tasks/index.js

const router = express.Router();

// Get all aircraft
router.get('/', async (req, res) => {
    console.log(req.user);
    const aircraft = await Aircraft.find({ userId: `${req.user._id}`});
    res.status(200).json(aircraft);
});

// Get a user's aircraft
router.get('/user/:uid', async (req, res) => {
    const aircraft = await Aircraft.find({ userId: `${req.params.uid}`});
    res.status(200).json(aircraft);
});

// Add an aircraft
router.post('/', asyncHandler(async (req, res) => {
    const newAircraft = req.body;
    newAircraft.userId = req.user._id;
    const aircraft = await Aircraft(newAircraft).save();
    res.status(201).json(aircraft);
}));

// Update Aircraft
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Aircraft.updateOne({
        _id: req.params.id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code:200, msg: 'Aircraft Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Aircraft' });
    }
});

// delete Aircraft
router.delete('/:id', async (req, res) => {
    const result = await Aircraft.deleteOne({
        _id: req.params.id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Aircraft' });
    }
});

export default router;
