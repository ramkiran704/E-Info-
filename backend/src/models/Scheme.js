
import mongoose from 'mongoose';

const schemeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    categoryKey: {
      type: String,
      required: true,
      enum: [
        'education',
        'employment',
        'housing',
        'financial',
        'senior-citizen',
        'disabled-citizen',
        'farmers',
        'healthcare',
        'business',
        'students'
      ]
    },
    description: {
      type: String,
      default: ''
    },
    eligibility: {
      type: String,
      required: true
    },
    benefits: {
      type: String,
      default: ''
    },
    documentsRequired: {
      type: [String],
      default: []
    },
    applicationLink: {
      type: String,
      default: ''
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Scheme = mongoose.model('Scheme', schemeSchema);

export default Scheme;
