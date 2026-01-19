import express from "express";
import {
  createDoctor,
  getAllDoctors,
  getDoctorById,
  updateDoctor,
  verifyDoctor,
  deleteDoctor
} from "../controllers/doctorController.js";

const router = express.Router();

/* Public */
router.get("/", getAllDoctors);
router.get("/:id", getDoctorById);

/* Protected */
router.post("/", createDoctor);
router.put("/:id", updateDoctor);

/* Admin only */
router.patch("/:id/verify", verifyDoctor);
router.delete("/:id", deleteDoctor);

export default router;