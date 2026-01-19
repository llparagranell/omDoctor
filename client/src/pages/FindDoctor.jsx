import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function FindDoctor() {

        const navigate = useNavigate();


    const [doctors, setDoctors] = useState([]);
    const [filteredDoctors, setFilteredDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [specialization, setSpecialization] = useState("");
    const [city, setCity] = useState("");
    const [day, setDay] = useState("");

    /* ===========================
       Fetch Doctors
    ============================ */
    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/doctors");
                setDoctors(res.data.data || []);
                setFilteredDoctors(res.data.data || []);
            } catch (err) {
                console.error("Failed to fetch doctors", err);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, []);

    /* ===========================
       Filters
    ============================ */
    useEffect(() => {
        let data = [...doctors];

        if (search) {
            data = data.filter(d =>
                d.fullName.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (specialization) {
            data = data.filter(d =>
                d.specialization.toLowerCase().includes(specialization.toLowerCase())
            );
        }

        if (city) {
            data = data.filter(d =>
                d.address?.city?.toLowerCase().includes(city.toLowerCase())
            );
        }

        if (day) {
            data = data.filter(d =>
                d.availability?.days?.includes(day)
            );
        }

        setFilteredDoctors(data);
    }, [search, specialization, city, day, doctors]);

    if (loading) {
        return <div className="p-10 text-center">Loading doctors...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <h1 className="text-3xl font-bold text-gray-900 mb-6">
                    Find a Doctor
                </h1>

                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <input
                        type="text"
                        placeholder="Search by name"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="px-4 py-2 border rounded-lg"
                    />

                    <input
                        type="text"
                        placeholder="Specialization"
                        value={specialization}
                        onChange={e => setSpecialization(e.target.value)}
                        className="px-4 py-2 border rounded-lg"
                    />

                    <input
                        type="text"
                        placeholder="City"
                        value={city}
                        onChange={e => setCity(e.target.value)}
                        className="px-4 py-2 border rounded-lg"
                    />

                    <select
                        value={day}
                        onChange={e => setDay(e.target.value)}
                        className="px-4 py-2 border rounded-lg"
                    >
                        <option value="">Available Day</option>
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>
                </div>

                {/* Doctor List */}
                {filteredDoctors.length === 0 ? (
                    <p className="text-center text-gray-500">
                        No doctors found
                    </p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {filteredDoctors.map(doctor => (
                            <div
                                key={doctor._id}
                                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
                            >
                                <h2 className="text-xl font-semibold text-gray-800">
                                    {doctor.fullName}
                                </h2>

                                <p className="text-sm text-gray-600">
                                    {doctor.specialization}
                                </p>

                                <p className="text-sm text-gray-500 mt-1">
                                    {doctor.hospital?.hospitalName} • {doctor.hospital?.department}
                                </p>

                                <p className="text-sm mt-2">
                                    📍 {doctor.address?.city || "N/A"}
                                </p>

                                <p className="text-sm mt-1">
                                    💬 Languages: {doctor.languagesSpoken?.join(", ") || "N/A"}
                                </p>

                                <p className="text-sm mt-1">
                                    🗓 {doctor.availability?.days?.join(", ")}
                                </p>

                                <p className="text-sm mt-1 font-medium">
                                    💰 ₹{doctor.consultationFee}
                                </p>

                                <button
                                    onClick={() => navigate(`/doctors/${doctor._id}`)}
                                    className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg cursor-pointer"
                                >
                                    View Profile
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
