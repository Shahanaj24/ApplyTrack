import mongoose from 'mongoose'

const jobApplicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    jobType: {
      type: String,
      enum: ['Remote', 'Hybrid', 'On-site'],
      required: true,
    },
    status: {
      type: String,
      enum: ['Saved', 'Applied', 'Interviewing', 'Offer', 'Rejected'],
      default: 'Saved',
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    interviewDate: {
      type: Date,
      default: null,
    },
    description: {
      type: String,
      default: '',
    },
    notes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  },
)

const JobApplication = mongoose.model('JobApplication', jobApplicationSchema)

export default JobApplication
