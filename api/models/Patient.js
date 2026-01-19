import mongoose from "mongoose";

/* ======================
   Sub Schemas
====================== */

// Emergency Contact
const EmergencyContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  relation: { type: String },
  phone: { type: String, required: true }
}, { _id: false });

// Medicine Schema
const MedicineSchema = new mongoose.Schema({
  medicineName: { type: String, required: true },
  dosage: { type: String },              // e.g. 500mg
  frequency: { type: String },            // e.g. twice a day
  duration: { type: String },             // e.g. 5 days
  instructions: { type: String }          // after food, before sleep
}, { _id: false });

// Prescription Schema
const PrescriptionSchema = new mongoose.Schema({
  doctorName: { type: String, required: true },
  hospitalName: { type: String },
  visitDate: { type: Date, required: true },
  diagnosis: { type: String },
  medicines: [MedicineSchema],
  routines: { type: String },
  dietaryAdvice: { type: String },
  followUpDate: { type: Date }
}, { timestamps: true });

// Appointment Schema
const AppointmentSchema = new mongoose.Schema({
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
  department: { type: String },
  appointmentDate: { type: Date },
  appointmentTime: { type: String },
  status: {
    type: String,
    enum: ["scheduled", "completed", "cancelled"],
    default: "scheduled"
  },
  notes: { type: String }
}, { timestamps: true });

// Report Schema
const ReportSchema = new mongoose.Schema({
  reportType: { type: String },           // Blood, X-ray, MRI
  reportDate: { type: Date },
  fileUrl: { type: String }
}, { timestamps: true });

/* ======================
   Main Patient Schema
====================== */

const PatientSchema = new mongoose.Schema({

  /* Basic Info */
  fullName: { type: String, required: true },
  gender: {
    type: String,
    enum: ["male", "female", "other"]
  },
  dateOfBirth: { type: Date },
  mobileNumber: { type: String, required: true },
  alternateContact: { type: String },
  email: { type: String, lowercase: true },
  password: { type: String, required: true },
  bloodGroup: { type: String },
  
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String
  },

  emergencyContact: EmergencyContactSchema,

  /* Medical Profile */
  height: { type: Number },               // cm
  weight: { type: Number },               // kg
  allergies: [String],
  chronicConditions: [String],
  pastMedicalHistory: String,
  surgicalHistory: String,
  familyMedicalHistory: String,

  /* Lifestyle */
  smoking: { type: Boolean, default: false },
  alcohol: { type: Boolean, default: false },
  dietType: {
    type: String,
    enum: ["veg", "non-veg", "vegan"]
  },
  sleepHours: { type: Number },

  /* Relations */
  prescriptions: [PrescriptionSchema],
  appointments: [AppointmentSchema],
  reports: [ReportSchema],

  /* System */
  isActive: { type: Boolean, default: true }

}, { timestamps: true });

export default mongoose.model("Patient", PatientSchema);
