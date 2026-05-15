// src/pages/BookAppointment.jsx

import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import DashboardLayout from '../components/layout/DashboardLayout'
import API from '../services/api'

export default function BookAppointment() {

    const navigate = useNavigate()
    const location = useLocation()

    // =========================================================
    // ✅ DATA FROM AI REPORT PAGE
    // =========================================================

    const department = location.state?.department
    const triage = location.state?.triage
    const report = location.state?.report

    // =========================================================
    // ✅ STATES
    // =========================================================

    const [allDoctors, setAllDoctors] = useState([])
    console.log("ALL DOCTORS =>", allDoctors)

    const [loadingDoctors, setLoadingDoctors] = useState(false)
    const [bookingDoctorId, setBookingDoctorId] = useState(null)

    const [error, setError] = useState('')
    const [message, setMessage] = useState('')

    // =========================================================
    // ✅ FORM
    // =========================================================

    const [form, setForm] = useState({
        doctor_id: '',
        appointment_date: '',
        appointment_time: '',
        symptoms: report?.symptoms || '',
        priority_level:
            triage?.risk_level === 'High'
                ? 'urgent'
                : triage?.risk_level === 'Moderate'
                    ? 'high'
                    : 'normal',
        notes: '',
    })

    // =========================================================
    // ✅ NORMALIZE
    // =========================================================

    const normalizeText = (text = '') => {
        return text.toLowerCase().trim()
    }

    // =========================================================
    // ✅ HANDLE CHANGE
    // =========================================================

    const handleChange = (e) => {

        const { name, value } = e.target

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    // =========================================================
    // ✅ FETCH DOCTORS
    // =========================================================

    useEffect(() => {

        const fetchDoctors = async () => {

            try {

                setLoadingDoctors(true)

                let backendDoctors = []

                try {

                    const dept =
                        department || 'General Medicine'

                    const res =
                        await API.get(
                            `/doctors/department/${encodeURIComponent(dept)}`
                        )

                    backendDoctors =
                        res.data?.doctors || []

                } catch (err) {

                    console.log(
                        'Backend doctor fetch failed'
                    )
                }

                // =================================================
                // ✅ DEMO DOCTORS
                // =================================================

                // const demoDoctors = [
                //     {
                //         id: 1,
                //         name: 'Riya Sharma',
                //         specialization: 'Cardiology',
                //         qualification: 'MBBS, DM Cardiology',
                //         experience_years: 10,
                //         consultation_fee: 1000,
                //         hospital_name: 'MediBridge Hospital',
                //         rating: 4.9,
                //         patients: '2.5K',
                //         image: 'https://i.pravatar.cc/300?img=47',
                //         availableSlots: [
                //             '10:00 AM',
                //             '11:30 AM',
                //             '12:30 PM',
                //             '03:00 PM',
                //             '05:00 PM',
                //         ],
                //     },
                //     {
                //         id: 1001,
                //         name: 'Arjun Mehta',
                //         specialization:
                //             'General Medicine',
                //         qualification:
                //             'MBBS, MD',
                //         experience_years: 12,
                //         consultation_fee: 700,
                //         hospital_name:
                //             'MediBridge Hospital',
                //         rating: 4.9,
                //         patients: '3.2K',
                //         image:
                //             'https://i.pravatar.cc/300?img=12',
                //         availableSlots: [
                //             '09:00 AM',
                //             '10:30 AM',
                //             '12:00 PM',
                //             '04:00 PM',
                //         ],
                //     },

                //     {
                //         id: 1002,
                //         name: 'Priya Patel',
                //         specialization:
                //             'General Physician',
                //         qualification:
                //             'MBBS',
                //         experience_years: 8,
                //         consultation_fee: 600,
                //         hospital_name:
                //             'Care Plus Clinic',
                //         rating: 5.0,
                //         patients: '1.8K',
                //         image:
                //             'https://i.pravatar.cc/300?img=32',
                //         availableSlots: [
                //             '11:00 AM',
                //             '01:00 PM',
                //             '03:30 PM',
                //             '06:00 PM',
                //         ],
                //     },

                //     {
                //         id: 1003,
                //         name: 'Sunita Nair',
                //         specialization:
                //             'Internal Medicine',
                //         qualification:
                //             'MBBS, DNB',
                //         experience_years: 15,
                //         consultation_fee: 900,
                //         hospital_name:
                //             'City Health Center',
                //         rating: 4.8,
                //         patients: '2.1K',
                //         image:
                //             'https://i.pravatar.cc/300?img=22',
                //         availableSlots: [
                //             '09:30 AM',
                //             '02:00 PM',
                //             '05:00 PM',
                //         ],
                //     },

                //     {
                //         id: 1004,
                //         name: 'Rohit Kapoor',
                //         specialization:
                //             'Cardiology',
                //         qualification:
                //             'MBBS, DM',
                //         experience_years: 11,
                //         consultation_fee: 1200,
                //         hospital_name:
                //             'HeartCare Institute',
                //         rating: 4.9,
                //         patients: '4K',
                //         image:
                //             'https://i.pravatar.cc/300?img=45',
                //         availableSlots: [
                //             '10:00 AM',
                //             '01:30 PM',
                //             '05:30 PM',
                //         ],
                //     },
                // ]

                // =================================================
                // ✅ MAP BACKEND DOCTORS
                // =================================================

                const mappedBackendDoctors =
                    backendDoctors.map((doc) => ({

                        ...doc,

                        image:
                            doc.image ||
                            `https://i.pravatar.cc/300?u=${doc.id}`,

                        rating: 4.8,

                        patients: '1K',

                        availableSlots: [
                            '09:00 AM',
                            '10:30 AM',
                            '12:00 PM',
                            '02:00 PM',
                            '04:30 PM',
                            '06:00 PM',
                        ],
                    }))
                setAllDoctors(mappedBackendDoctors)

            } catch (err) {

                console.log(err)

            } finally {

                setLoadingDoctors(false)
            }
        }

        fetchDoctors()

    }, [])

    // =========================================================
    // ✅ FILTER DOCTORS
    // =========================================================

    // 
    const doctors = useMemo(() => {

        return allDoctors

    }, [allDoctors])
    // =========================================================
    // ✅ BOOK APPOINTMENT DIRECTLY
    // =========================================================

    const handleBookAppointment =
        async (doc, slot) => {

            try {

                setError('')
                setMessage('')

                setBookingDoctorId(doc.id)

                // =================================================
                // ✅ TODAY DATE
                // =================================================

                const today =
                    new Date()
                        .toISOString()
                        .split('T')[0]

                // =================================================
                // ✅ APPOINTMENT DATA
                // =================================================

                const appointmentData = {

                    doctor_id: Number(doc.id),

                    appointment_date:
                        today,

                    appointment_time:
                        slot,

                    symptoms:
                        form.symptoms ||
                        'General consultation',

                    priority_level:
                        form.priority_level,

                    notes:
                        form.notes,
                }

                // =================================================
                // ✅ DEMO MODE
                // =================================================

                // if (
                //     Number(doc.id) >= 1000
                // ) {

                //     // SAVE LOCAL

                //     const existingAppointments =
                //         JSON.parse(
                //             localStorage.getItem(
                //                 'appointments'
                //             ) || '[]'
                //         )

                //     const newAppointment =
                //     {
                //         id:
                //             Date.now(),

                //         doctor_name:
                //             doc.name,

                //         specialization:
                //             doc.specialization,

                //         hospital_name:
                //             doc.hospital_name,

                //         appointment_date:
                //             today,

                //         appointment_time:
                //             slot,

                //         symptoms:
                //             appointmentData.symptoms,

                //         priority_level:
                //             appointmentData.priority_level,

                //         status:
                //             'Pending',
                //     }

                //     localStorage.setItem(
                //         'appointments',

                //         JSON.stringify([
                //             newAppointment,
                //             ...existingAppointments,
                //         ])
                //     )

                //     // =================================================
                //     // ✅ SAVE FOR DOCTOR DASHBOARD
                //     // =================================================

                //     const doctorAppointments =
                //         JSON.parse(
                //             localStorage.getItem(
                //                 `doctor_${doc.id}_appointments`
                //             ) || '[]'
                //         )

                //     localStorage.setItem(

                //         `doctor_${doc.id}_appointments`,

                //         JSON.stringify([
                //             newAppointment,
                //             ...doctorAppointments,
                //         ])
                //     )

                //     setMessage(
                //         `Appointment booked with Dr. ${doc.name}`
                //     )

                //     setTimeout(() => {

                //         navigate(
                //             '/my-appointments'
                //         )

                //     }, 1500)

                //     return
                // }

                // =================================================
                // ✅ BACKEND API
                // =================================================

                const res =
                    await API.post(
                        '/appointments',
                        appointmentData
                    )

                setMessage(
                    res.data?.message ||
                    'Appointment booked successfully'
                )

                setTimeout(() => {

                    navigate(
                        '/my-appointments'
                    )

                }, 1500)

            } catch (err) {

                const msg =
                    err.response?.data
                        ?.message ||
                    'Failed to book appointment'

                setError(msg)

            } finally {

                setBookingDoctorId(null)
            }
        }

    return (

        <DashboardLayout>

            <div className="max-w-7xl mx-auto pb-10">

                {/* ================================================= */}
                {/* HEADER */}
                {/* ================================================= */}

                <div className="mb-8">

                    <h1 className="text-4xl font-bold text-slate-800">
                        📅 Book Appointment
                    </h1>

                    <p className="text-slate-500 mt-2 text-lg">
                        Select specialist doctor and instantly book consultation
                    </p>

                </div>

                {/* ================================================= */}
                {/* AI DEPARTMENT */}
                {/* ================================================= */}

                {department && (

                    <div className="mb-8 bg-gradient-to-r from-blue-50 to-teal-50 border border-blue-100 rounded-3xl p-6">

                        <p className="text-sm text-blue-700 font-semibold">
                            🤖 AI Suggested Department
                        </p>

                        <h2 className="text-3xl font-bold text-slate-800 mt-2">
                            {department}
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Recommended doctors based on AI analysis
                        </p>

                    </div>
                )}

                {/* ================================================= */}
                {/* ERROR / SUCCESS */}
                {/* ================================================= */}

                {error && (

                    <div className="mb-6 bg-red-50 border border-red-200 text-red-600 rounded-2xl px-4 py-4">
                        {error}
                    </div>
                )}

                {message && (

                    <div className="mb-6 bg-green-50 border border-green-200 text-green-700 rounded-2xl px-4 py-4">
                        {message}
                    </div>
                )}

                {/* ================================================= */}
                {/* QUICK DETAILS */}
                {/* ================================================= */}

                <div className="bg-white rounded-3xl border border-slate-200 p-6 mb-8">

                    <div className="grid md:grid-cols-3 gap-5">

                        <div>

                            <p className="text-sm text-slate-500 mb-2">
                                🩺 Symptoms
                            </p>

                            <textarea
                                name="symptoms"
                                value={
                                    form.symptoms
                                }
                                onChange={
                                    handleChange
                                }
                                rows={3}
                                placeholder="Describe symptoms..."
                                className="w-full border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                            />

                        </div>

                        <div>

                            <p className="text-sm text-slate-500 mb-2">
                                🚨 Priority
                            </p>

                            <select
                                name="priority_level"
                                value={
                                    form.priority_level
                                }
                                onChange={
                                    handleChange
                                }
                                className="w-full border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                            >
                                <option value="normal">
                                    Normal
                                </option>

                                <option value="high">
                                    High
                                </option>

                                <option value="urgent">
                                    Urgent
                                </option>

                            </select>

                        </div>

                        <div>

                            <p className="text-sm text-slate-500 mb-2">
                                📝 Notes
                            </p>

                            <textarea
                                name="notes"
                                value={
                                    form.notes
                                }
                                onChange={
                                    handleChange
                                }
                                rows={3}
                                placeholder="Additional notes..."
                                className="w-full border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                            />

                        </div>

                    </div>

                </div>

                {/* ================================================= */}
                {/* DOCTORS */}
                {/* ================================================= */}

                <div className="space-y-6">

                    {loadingDoctors ? (

                        <div className="bg-white rounded-3xl p-6 border border-slate-200">
                            Loading doctors...
                        </div>

                    ) : doctors.length === 0 ? (

                        <div className="bg-red-50 border border-red-100 text-red-600 rounded-3xl p-5">
                            No doctors found
                        </div>

                    ) : (

                        doctors.map((doc) => (

                            <div
                                key={doc.id}
                                className="bg-white rounded-3xl border border-slate-200 p-6 hover:shadow-lg transition-all"
                            >

                                <div className="flex flex-col lg:flex-row gap-6">

                                    {/* LEFT */}

                                    <div className="flex gap-5 flex-1">

                                        <img
                                            src={doc.image}
                                            alt={doc.name}
                                            className="w-28 h-28 rounded-3xl object-cover border"
                                        />

                                        <div>

                                            <h3 className="text-3xl font-bold text-slate-800">
                                                {doc.full_name || doc.name}
                                            </h3>

                                            <p className="text-teal-600 font-semibold mt-1">
                                                {doc.specialization}
                                            </p>

                                            <div className="flex items-center gap-2 mt-3 text-sm text-slate-500">

                                                <span>
                                                    ⭐ {doc.rating}
                                                </span>

                                                <span>
                                                    •
                                                </span>

                                                <span>
                                                    {doc.patients} patients
                                                </span>

                                            </div>

                                            <div className="mt-4 space-y-2">

                                                <p className="text-slate-600">
                                                    🎓 {doc.qualification}
                                                </p>

                                                <p className="text-slate-600">
                                                    💼 {doc.experience_years} years experience
                                                </p>

                                                <p className="text-slate-600">
                                                    🏥 {doc.hospital_name}
                                                </p>

                                            </div>

                                        </div>


                                    </div>


                                    {/* RIGHT */}

                                    <div className="lg:w-[360px]">

                                        <div className="flex items-center justify-between mb-4">

                                            <div>

                                                <p className="text-green-600 font-semibold">
                                                    Available Today
                                                </p>

                                                <p className="text-sm text-slate-500 mt-1">
                                                    ₹{doc.consultation_fee}
                                                </p>

                                            </div>


                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => navigate(`/doctor-profile/${doc.id}`)}
                                            className="mb-4 w-full py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition"
                                        >
                                            View Profile
                                        </button>
                                        {/* SLOTS */}

                                        <div className="grid grid-cols-2 gap-3">

                                            {doc.availableSlots.map(
                                                (
                                                    slot,
                                                    idx
                                                ) => (

                                                    <button
                                                        key={idx}
                                                        type="button"
                                                        onClick={() =>
                                                            handleBookAppointment(
                                                                doc,
                                                                slot
                                                            )
                                                        }
                                                        disabled={
                                                            bookingDoctorId ===
                                                            doc.id
                                                        }
                                                        className="py-3 rounded-2xl border font-semibold transition bg-white border-slate-200 hover:bg-teal-600 hover:text-white hover:border-teal-600"
                                                    >

                                                        {bookingDoctorId ===
                                                            doc.id
                                                            ? 'Booking...'
                                                            : slot}

                                                    </button>
                                                )
                                            )}

                                        </div>

                                    </div>

                                </div>

                            </div>
                        ))
                    )}

                </div>

            </div>

        </DashboardLayout>
    )
}