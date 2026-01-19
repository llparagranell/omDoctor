import Doctor from "../models/Doctor.js";

/* ==============================
   Create Doctor Profile
================================ */
export const createDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json({
      success: true,
      message: "Doctor created successfully",
      data: doctor
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

/* ==============================
   Get All Doctors
================================ */
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 });
    res.json({ success: true, data: doctors });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ==============================
   Get Doctor By ID
================================ */
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id)
      // .populate("patientsTreated")
      // .populate("appointments")
      // .populate("reportsUploaded");

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.json({ success: true, data: doctor });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

/* ==============================
   Update Doctor
================================ */
export const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.json({
      success: true,
      message: "Doctor updated",
      data: doctor
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

/* ==============================
   Verify Doctor (Admin Only)
================================ */
export const verifyDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      {
        isVerified: true,
        verifiedBy: req.user.id,
        verifiedAt: new Date()
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "Doctor verified successfully",
      data: doctor
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

/* ==============================
   Delete Doctor (Soft Delete)
================================ */
export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    res.json({
      success: true,
      message: "Doctor deactivated",
      data: doctor
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};