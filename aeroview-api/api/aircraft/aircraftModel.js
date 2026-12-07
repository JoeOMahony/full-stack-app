import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const AircraftSchema = new Schema({
  registrationNumber: {
    type: String,
    required: [true, 'Registration number is required'],
    trim: true,
    maxlength: [8, 'Registration number must be at most 8 characters long'],
    uppercase: true
  },
  manufacturer: {
    type: String,
    trim: true,
    maxlength: [100, 'Manufacturer name must be at most 100 characters long']
  },
  model: {
    type: String,
    trim: true,
    maxlength: [60, 'Model name must be at most 60 characters long']
  },
  airline: {
    type: String,
    trim: true,
    maxlength: [100, 'Airline name must be at most 100 characters long']
  },
  yearOfManufacture: {
    type: Number,
    min: [1950, 'Year of manufacture must be in YYYY format and at least 1950'],
    max: [new Date().getFullYear(), 'Year of manufacture must not be in the future'],
    validate: {
      // validator: Number.isInteger,
      validator: (val) => Number.isInteger(val) || val === null, // Allow null values on optional fields
      message: 'Year of manufacture must be a whole number'
    }
  },
  operatorCategory: { 
    type: String, 
    enum: { 
      values: ["Commercial", "Private", "Government", "Unknown"], 
      message: 'Operator category must be either "Commercial", "Private", "Government", or "Unknown"' 
    },
    default: "Unknown"
  },
  dateSpotted: { 
    type: Date, 
    default: Date.now 
  },
  notes: { 
    type: String, 
    trim: true, 
    maxlength: [1000, 'Notes must be at most 1000 characters long'] 
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  }
}, { timestamps: true });

// Checks that the registration number starts with a letter and only contains alphanumeric characters, plus one optional hyphen. Trailing hyphens aren't allowed.
const registrationNumberValidator = (registrationNumber) => {
  const regex = /^[A-Z][A-Z0-9]*(-[A-Z0-9]+)?$/;
  return regex.test(registrationNumber);
};

// Checks that the date is in the past
const dateValidator = (date) => {
  return date <= new Date();
};

AircraftSchema.path("registrationNumber").validate(registrationNumberValidator, 'Registration number must start with a letter and only contain alphanumeric characters, plus one optional hyphen (not trailing)');
AircraftSchema.path("dateSpotted").validate(dateValidator, 'Date spotted must be in the past');

export default mongoose.model('Aircraft', AircraftSchema);
