import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/layout/DashboardLayout'
import API from '../services/api'

export default function DoctorProfileView() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [doctor, setDoctor] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                setLoading(true)
                setError('')

                const res = await API.get(`/doctors/${id}`)
                setDoctor(res.data?.doctor || null)
            } catch (err) {
                setError('Failed to load doctor profile')
            } finally {
                setLoading(false)
            }
        }

        fetchDoctor()
    }, [id])

    if (loading) {
        return (
            <DashboardLayout>
                <div className="section-card p-6">Loading doctor profile...</div>
            </DashboardLayout>
        )
    }

    if (error || !doctor) {
        return (
            <DashboardLayout>
                <div className="section-card p-6 text-red-600">
                    {error || 'Doctor not found'}
                </div>
            </DashboardLayout>
        )
    }

    return (
        <DashboardLayout>
            <div className="max-w-5xl mx-auto">

                <button
                    onClick={() => navigate(-1)}
                    className="mb-5 text-sm font-semibold text-teal-600 hover:underline"
                >
                    ← Back
                </button>

                <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">

                    <div className="flex flex-col md:flex-row gap-8">

                        <img
                            src={doctor.profile_image || `https://i.pravatar.cc/300?u=${doctor.id}`}
                            alt={doctor.full_name}
                            className="w-40 h-40 rounded-3xl object-cover border"
                        />

                        <div className="flex-1">

                            <h1 className="text-4xl font-bold text-slate-800">
                                {doctor.full_name}
                            </h1>

                            <p className="text-teal-600 font-bold text-lg mt-2">
                                {doctor.specialization}
                            </p>

                            <p className="text-slate-500 mt-1">
                                {doctor.department}
                            </p>

                            <div className="grid md:grid-cols-2 gap-4 mt-6 text-slate-700">

                                <p>🎓 Qualification: {doctor.qualification || 'N/A'}</p>
                                <p>💼 Experience: {doctor.experience_years || 0} years</p>
                                <p>💰 Fee: ₹{doctor.consultation_fee || 0}</p>
                                <p>📞 Phone: {doctor.phone || 'N/A'}</p>
                                <p>🏥 Hospital: {doctor.hospital_name || 'N/A'}</p>
                                <p>🟢 Status: {doctor.availability_status || 'available'}</p>
                                <p>📅 Available Days: {doctor.available_days || 'Mon-Fri'}</p>
                                <p>📧 Email: {doctor.email || 'N/A'}</p>

                            </div>

                            <div className="mt-6">
                                <h2 className="text-xl font-bold text-slate-800 mb-2">
                                    About Doctor
                                </h2>

                                <p className="text-slate-600 leading-relaxed">
                                    {doctor.about || 'No description added yet.'}
                                </p>
                            </div>

                            <button
                                onClick={() => navigate('/book-appointment')}
                                className="mt-7 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl"
                            >
                                Book Appointment
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </DashboardLayout>
    )
}