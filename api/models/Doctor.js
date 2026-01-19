import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true
    },

    dateOfBirth: { type: Date, required: true },

    mobileNumber: { type: String, required: true },

    alternateContact: String,

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    specialization: { type: String, required: true },

    qualification: { type: String, required: true },

    experienceYears: { type: Number, min: 0 },

    medicalLicenseNumber: {
      type: String,
      required: true,
      unique: true
    },

    licenseIssuedBy: { type: String, required: true },

    licenseExpiry: { type: Date, required: true },

    hospital: {
      hospitalId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital",
        required: true
      },
      hospitalName: { type: String, required: true },
      department: { type: String, required: true }
    },

    address: {
      street: String,
      city: String,
      state: String,
      pincode: String
    },

    availability: {
      days: [String],
      timeSlots: [String]
    },

    consultationFee: { type: Number, default: 0 },

    languagesSpoken: { type: [String], default: [] },

    isVerified: { type: Boolean, default: false },

    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    verifiedAt: Date,

    rating: { type: Number, default: 0 },

    totalConsultations: { type: Number, default: 0 },

    /* ✅ UNCOMMENTED RELATIONS */
    patientsTreated: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Patient"
      }
    ],

    appointments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Appointment"
      }
    ],

    reportsUploaded: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Report"
      }
    ],

    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", DoctorSchema);
