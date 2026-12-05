
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    // Basic user information
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: [true, 'Password is required']
    },

    phone: {
      type: String,
      trim: true,
      default: ''
    },

    // User category
    userType: {
      type: String,
      required: true,
      enum: [
        'Student',
        'Farmer',
        'Business',
        'Senior Citizen',
        'Disabled Citizen',
        'General'
      ],
      default: 'General'
    },

    // User role for authorization
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    },

    state: {
      type: String,
      default: ''
    },

    // Category-specific user information
    categoryDetails: {
      // Student details
      institution: {
        type: String,
        default: ''
      },

      educationLevel: {
        type: String,
        default: ''
      },

      // Farmer details
      landSizeInAcres: {
        type: Number,
        default: 0,
        min: 0
      },

      cropTypes: [
        {
          type: String,
          trim: true
        }
      ],

      // Business details
      companyName: {
        type: String,
        default: ''
      },

      registrationNumber: {
        type: String,
        default: ''
      },

      // Disabled citizen details
      disabilityType: {
        type: String,
        default: ''
      },

      disabilityPercentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      },

      // Senior citizen details
      age: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // Track government scheme applications
    appliedSchemes: [
      {
        schemeId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Scheme',
          required: true
        },

        appliedAt: {
          type: Date,
          default: Date.now
        },

        status: {
          type: String,
          enum: [
            'Pending',
            'Approved',
            'Rejected'
          ],
          default: 'Pending'
        }
      }
    ]
  },

  {
    timestamps: true
  }
);

// Create User model
const User = mongoose.model('User', UserSchema);

export default User;
