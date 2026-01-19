import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

/* Dummy avatar generator */
const getDoctorAvatar = (gender) => {
  if (gender === "female") {
    return "https://randomuser.me/api/portraits/women/44.jpg";
  }
  return "https://randomuser.me/api/portraits/men/46.jpg";
};

export default function DoctorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
console.log(`http://localhost:5000/api/doctors/${id}`);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/doctors/${id}`
        );
        setDoctor(res.data.data);
      } catch (err) {
        console.error("Failed to load doctor", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  if (loading) {
    return <div className="p-10 text-center">Loading profile...</div>;
  }

  if (!doctor) {
    return <div className="p-10 text-center">Doctor not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-indigo-600 font-medium"
        >
          ← Back to Doctors
        </button>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-cyan-600 p-8 text-white">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <img
                src={getDoctorAvatar(doctor.gender)}
                alt="Doctor"
                className="w-32 h-32 rounded-full border-4 border-white object-cover"
              />

              <div>
                <h1 className="text-3xl font-bold">
                  {doctor.fullName}
                </h1>
                <p className="text-lg opacity-90">
                  {doctor.specialization}
                </p>
                <p className="text-sm opacity-80">
                  {doctor.qualification}
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left */}
            <div className="md:col-span-2 space-y-6">
              {/* Intro */}
              <section>
                <h2 className="text-xl font-semibold mb-2">
                  About Doctor
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Dr. {doctor.fullName.split(" ")[1]} is a highly experienced{" "}
                  {doctor.specialization} specialist with over{" "}
                  {doctor.experienceYears || 0}+ years of experience. Known for
                  patient-centric care and clinical excellence, Dr.{" "}
                  {doctor.fullName.split(" ")[1]} practices at{" "}
                  {doctor.hospital?.hospitalName}.
                </p>
              </section>

              {/* Hospital */}
              <section>
                <h2 className="text-xl font-semibold mb-2">
                  Hospital & Department
                </h2>
                <p className="text-gray-700">
                  🏥 {doctor.hospital?.hospitalName}
                </p>
                <p className="text-gray-700">
                  🧪 Department: {doctor.hospital?.department}
                </p>
              </section>

              {/* Availability */}
              <section>
                <h2 className="text-xl font-semibold mb-2">
                  Availability
                </h2>
                <p className="text-gray-700">
                  📅 Days: {doctor.availability?.days.join(", ")}
                </p>
                <p className="text-gray-700">
                  ⏰ Time Slots: {doctor.availability?.timeSlots.join(", ")}
                </p>
              </section>

              {/* Languages */}
              <section>
                <h2 className="text-xl font-semibold mb-2">
                  Languages Spoken
                </h2>
                <div className="flex flex-wrap gap-2">
                  {doctor.languagesSpoken.map((lang, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Right */}
            <div className="space-y-6">
              {/* Consultation */}
              <div className="bg-gray-100 p-6 rounded-xl">
                <h3 className="text-lg font-semibold mb-2">
                  Consultation Fee
                </h3>
                <p className="text-2xl font-bold text-indigo-600">
                  ₹{doctor.consultationFee}
                </p>
              </div>

              {/* Contact */}
              <div className="bg-gray-100 p-6 rounded-xl">
                <h3 className="text-lg font-semibold mb-2">
                  Contact Information
                </h3>
                <p>📞 {doctor.mobileNumber}</p>
                {doctor.alternateContact && (
                  <p>📞 {doctor.alternateContact}</p>
                )}
                <p>✉️ {doctor.email}</p>
                <p className="mt-2">
                  📍 {doctor.address?.city}, {doctor.address?.state}
                </p>
              </div>

              {/* License */}
              <div className="bg-gray-100 p-6 rounded-xl">
                <h3 className="text-lg font-semibold mb-2">
                  Medical License
                </h3>
                <p>🆔 {doctor.medicalLicenseNumber}</p>
                <p>Issued by: {doctor.licenseIssuedBy}</p>
                <p>
                  Valid till:{" "}
                  {new Date(doctor.licenseExpiry).toLocaleDateString()}
                </p>
              </div>

              {/* CTA */}
              <button className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition">
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
