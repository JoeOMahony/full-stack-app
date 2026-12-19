import express from 'express';
import Aircraft from './aircraftModel';

// Based on tasks/index.js

const router = express.Router();

// Get all aircraft for the logged-in user
router.get('/', async (req, res) => {
    const aircraft = await Aircraft.find({ userId: req.user._id}); // Users can only see their own aircraft
    res.status(200).json(aircraft);
});

// Get a single aircraft by ID for the logged-in user
router.get('/:id', async (req, res) => {
    const aircraft = await Aircraft.findOne({ _id: req.params.id, userId: req.user._id }); // Users can only see their own aircraft
    if (aircraft) {
        res.status(200).json(aircraft);
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find aircraft with ID: ' + req.params.id });
    }
});

// Get a parameter user's aircraft
// router.get('/user/:uid', async (req, res) => {
//     const aircraft = await Aircraft.find({ userId: `${req.params.uid}`});
//     res.status(200).json(aircraft);
// });

// Add an aircraft
router.post('/', async (req, res) => {
    const newAircraft = req.body;
    newAircraft.userId = req.user._id;
    const aircraft = await new Aircraft(newAircraft).save();
    res.status(201).json(aircraft);
});

// Update Aircraft
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    if (req.body.userId) delete req.body.userId; // Prevent changing the userId of the aircraft

    const result = await Aircraft.updateOne({ _id: req.params.id, userId: req.user._id }, // Users can only update their own aircraft
        req.body, 
        { runValidators: true }); // Ensure that schema validation runs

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
        userId: req.user._id 
    }); // Users can only delete their own aircraft
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Aircraft' });
    }
});

export default router;
