import mongoose from 'mongoose';

const Schema = mongoose.Schema;

/* Aircraft Schema  
Required fields: registrationNumber, userId {composite primary key}

*/
const AircraftSchema = new Schema({
  registrationNumber: { type: String, required: true, trim: true, maxlength: [8, 'Registration number must be at most 8 characters long'] },
  manufacturer: { type: String, trim: true, maxlength: [100, 'Manufacturer name must be at most 100 characters long'] },
  model: { type: String, trim: true, maxlength: [60, 'Model name must be at most 60 characters long'] },
  airline: { type: String, trim: true, maxlength: [100, 'Airline name must be at most 100 characters long'] },
  yearOfManufacture: { type: Number, min: [1950, 'Year of manufacture must be at least 1950'], max: [new Date().getFullYear(), 'Year of manufacture must not be in the future'] },
  operatorCategory: { type: String, enum: ["Commercial", "Private", "Government"] },
  dateSpotted: { type: Date, default: Date.now },
  notes: { type: String, trim: true, maxlength: [1000, 'Notes must be at most 1000 characters long'] },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
});

// Checks that the registration number starts with a letter and only contains alphanumeric characters, plus one optional hyphen
const registrationNumberValidator = (registrationNumber) => {
  const regex = /^[A-Z][A-Z0-9]*-?[A-Z0-9]*$/;
  return regex.test(registrationNumber);
};

const dateValidator = (date) => {
  return date <= new Date();
};

AircraftSchema.path("registrationNumber").validate(registrationNumberValidator, 'Registration number must start with a letter and only contain alphanumeric characters, plus one optional hyphen');
AircraftSchema.path("dateSpotted").validate(dateValidator, 'Date spotted must be in the past');

export default mongoose.model('Aircraft', AircraftSchema);
