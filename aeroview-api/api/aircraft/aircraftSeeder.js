import Aircraft from './aircraftModel.js';
import { aircraftData } from './aircraftData.js';

// Seeds the user Joe with 10 sample aircraft entries from the aircraftData.js file
// If Joe already has aircraft data, the function returns
// Called once in the db/index.js file
const seedAircraftData = async () => {
    try {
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