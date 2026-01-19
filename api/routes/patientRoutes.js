import express from "express";
import {
  createPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
  addPrescription,
  addAppointment,
  addReport
} from "../controllers/patientController.js";

const router = express.Router();

router.post("/", createPatient);
router.get("/", getAllPatients);
router.get("/:id", getPatientById);
router.put("/:id", updatePatient);
router.delete("/:id", deletePatient);

router.post("/:id/prescriptions", addPrescription);
router.post("/:id/appointments", addAppointment);
router.post("/:id/reports", addReport);

export default router;
