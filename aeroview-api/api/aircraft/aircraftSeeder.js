import Aircraft from './aircraftModel.js';
import { aircraftData } from './aircraftData.js';
import User from '../users/userModel.js';

// Seeds the user Joe with 10 sample aircraft entries from the aircraftData.js file
// If Joe already has aircraft data, the function returns
// Called once in the db/index.js file
const seedAircraftData = async () => {
    try {
        // For running on new machines, create an account for me if it doesn't already exist
        if (!(await User.findById("6b0ff6c25d449bd05b27b40f"))) { // userId is hardcoded so it matches the seed data
            await User.create({ _id: "6b0ff6c25d449bd05b27b40f", username: "Joe", password: "Password123!" });
            console.log('Joe created successfully! Beginning seeding...');
        }

        // await Aircraft.deleteMany({ userId: "6b0ff6c25d449bd05b27b40f" });
        if (await Aircraft.countDocuments({ userId: "6b0ff6c25d449bd05b27b40f" }) > 0) {
            console.log('Joe (6b0ff6c25d449bd05b27b40f) already has aircraft data');
            return;
        }
        await Aircraft.insertMany(aircraftData.aircraft);
        console.log('Aircraft data seeded successfully for user Joe (6b0ff6c25d449bd05b27b40f)');
    } catch (error) {
        console.error('Failed to seed aircraft data:', error);
    }
};

export default seedAircraftData;