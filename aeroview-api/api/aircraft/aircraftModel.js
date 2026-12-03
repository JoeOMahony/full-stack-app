import mongoose from 'mongoose';

const Schema = mongoose.Schema;

/* Aircraft Schema  
Required fields: registrationNumber, userId {composite primary key}

*/
const AircraftSchema = new Schema({
  registrationNumber: { type: String, required: true },
  manufacturer: { type: String },
  model: { type: String },
  airline: { type: String },
  yearOfManufacture: { type: Number },
  operatorCategory: { type: String, enum: ["Commercial", "Private", "Government"]},
  dateSpotted: Date,
  notes: String,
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

// Checks year is between 1950 and current year
const yearValidator = (year) => {
  const currentYear = new Date().getFullYear();
  return year >= 1950 && year <= currentYear;
};

// Checks date is in the past
const dateValidator = (date) => {
  return date < new Date(); 
};

AircraftSchema.path("yearOfManufacture").validate(yearValidator, 'Year of manufacture must be between 1950 and the current year');
AircraftSchema.path("registrationNumber").validate(registrationNumberValidator, 'Registration number must start with a letter and only contain alphanumeric characters, plus one optional hyphen');
AircraftSchema.path("dateSpotted").validate(dateValidator, 'Date spotted must be in the past');

export default mongoose.model('Aircraft', AircraftSchema);
