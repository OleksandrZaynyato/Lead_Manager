import * as mongoose from "mongoose";

const LeadModel = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
    phone: {
    type: String,
    required: true,
  },
    reviews: {
    type: [String],
    default: [],
  },
});

export default mongoose.model('Lead', LeadModel);