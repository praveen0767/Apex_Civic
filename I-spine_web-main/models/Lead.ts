import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a name for this lead."],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please provide an email for this lead."],
      trim: true,
      lowercase: true,
    },
    organization: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    engagementArea: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      required: [true, "Please provide a message."],
      trim: true,
    },
    preferredContactMethod: {
      type: String,
      enum: ['email', 'phone', 'whatsapp'],
      default: 'email',
    }
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  }
);

export default mongoose.models.Lead || mongoose.model("Lead", LeadSchema);
