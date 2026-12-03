import mongoose from 'mongoose';

const Schema = mongoose.Schema;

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
    ref: 'User'
  }
});

const dateValidator = (date) => {
  return date < new Date(); // checks date is in the past
};

AircraftSchema.path("yearOfManufacture").validate(dateValidator);
AircraftSchema.path("dateSpotted").validate(dateValidator);

export default mongoose.model('Aircraft', AircraftSchema);
