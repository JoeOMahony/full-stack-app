import express from 'express';
import Aircraft from './aircraftModel';
import User from '../users/userModel'; // where favourites schema is

// Based on tasks/index.js

const router = express.Router();

// Get all aircraft for the logged-in user
router.get('/', async (req, res) => {
    const aircraft = await Aircraft.find({ userId: req.user._id }); // Users can only see their own aircraft
    res.status(200).json(aircraft);
});

// Favourites functionality 
// Get favourites list for the logged in user
router.get('/list', async (req, res) => {
    const user = await User.findById(req.user._id).populate('favourites');
    if (user) {
        res.status(200).json(user.favourites);
    } else {
        res.status(404).json({ code: 404, msg: 'User not found with ID: ' + req.user._id });
    }
});

// Add an aircraft to favourites list
router.post('/list', async (req, res) => {
    const { aircraftId } = req.body;
    if (!aircraftId) {
        return res.status(400).json({ code: 400, msg: 'Aircraft ID is required!' });
    }

    const aircraft = await Aircraft.findOne({ _id: aircraftId, userId: req.user._id }); // can't fetch other users' aircraft
    if (!aircraft) {
        return res.status(404).json({ code: 404, msg: 'Aircraft not found with ID: ' + aircraftId });
    }

    const user = await User.findByIdAndUpdate(
        req.user._id,
        { $addToSet: { favourites: aircraft._id } }, // storing the document reference, not the document
        { returnDocument: 'after' }
    ).populate('favourites');

    res.status(201).json(user.favourites);
});

// Delete an aircraft from favourites list
router.delete('/list/:aircraftId', async (req, res) => {
    const { aircraftId } = req.params;

    const user = await User.findByIdAndUpdate(
        req.user._id,
        { $pull: { favourites: aircraftId } },
        { returnDocument: 'after' }
    ).populate('favourites');

    if (user) {
        res.status(200).json(user.favourites);
    } else {
        res.status(404).json({ code: 404, msg: 'User not found for ID: ' + req.user._id });
    }
});

// Clear the favourites list
router.put('/list', async (req, res) => {
    const { aircraftIds = [] } = req.body || {}; // default to empty arr if not provided
    if (!Array.isArray(aircraftIds)) {
        return res.status(400).json({ code: 400, msg: 'aircraftIds must be an array: ' + typeof aircraftIds });
    }

    const ownedAircraft = await Aircraft.find({
        _id: {
            $in: aircraftIds
        }, userId: req.user._id
    });
    const validIds = ownedAircraft.map((a) => a._id);

    const user = await User.findByIdAndUpdate(
        req.user._id,
        { favourites: validIds },
        { returnDocument: 'after' }
    ).populate('favourites');

    res.status(200).json(user.favourites);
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
        res.status(200).json({ code: 200, msg: 'Aircraft Updated Successfully' });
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
        // Remove from favourites if it was there
        await User.findByIdAndUpdate(req.user._id, { $pull: { favourites: req.params.id } });
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Aircraft' });
    }
});

export default router;