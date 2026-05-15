import { useState } from 'react'
import API from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function SymptomForm({ onClose, onSuccess }) {
    const navigate = useNavigate()

    const [form, setForm] = useState({
        // 👤 Patient Info
        name: '',
        age: '',
        gender: 'female',
        phone: '',
        blood: '',
        dob: '',

        // 🩺 Symptoms
        symptoms: '',
        duration: '',
        severity: 'low',

        // 📊 Vitals
        temperature: '',
        bp: '',
        pulse: '',
        spo2: '',
        rr: '',
        weight: '',

        // 📁 Medical History
        existing_conditions: '',
        allergies: '',
        past_surgeries: '',

        // 📝 Extra
        notes: ''
    })

    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!form.symptoms.trim()) {
            return alert('⚠️ Please enter symptoms')
        }

        try {
            setLoading(true)

            // ✅ 1. AI TRIAGE
            const triageRes = await API.post('/ai/triage', form)

            const triageData = triageRes.data.triage

            console.log('AI TRIAGE:', triageData)

            // ✅ Department from AI
            const suggestedDepartment =
                triageData?.department ||
                triageData?.suggested_department ||
                triageData?.specialist ||
                'General Medicine'

            // ✅ 2. GENERATE PDF
            const pdfRes = await API.post(
                '/reports/generate',
                {
                    symptoms: form.symptoms,
                    triage: triageData,
                    extra: form
                },
                {
                    responseType: 'blob'
                }
            )

            // ✅ 3. DOWNLOAD PDF
            const blob = new Blob([pdfRes.data], {
                type: 'application/pdf'
            })

            const url = window.URL.createObjectURL(blob)

            const link = document.createElement('a')

            link.href = url
            link.download = 'MediBridge_Report.pdf'

            document.body.appendChild(link)
            link.click()

            // cleanup
            document.body.removeChild(link)
            window.URL.revokeObjectURL(url)

            alert('✅ AI Report Generated Successfully!')

            // ✅ parent callback
            if (onSuccess) {
                onSuccess(triageData)
            }

            // ✅ DIRECT REDIRECT TO BOOK APPOINTMENT
            navigate('/book-appointment', {
                state: {
                    aiGenerated: true,

                    // 👇 important
                    department: suggestedDepartment,

                    // 👇 pass full report
                    reportData: {
                        symptoms: form.symptoms,
                        triage: triageData,
                        extra: form
                    }
                }
            })

            if (onClose) {
                onClose()
            }

        } catch (err) {
            console.log('ERROR:', err.response?.data || err.message)

            alert(
                err.response?.data?.message ||
                '❌ Something went wrong'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-6 bg-white rounded-2xl shadow-xl w-full max-w-3xl mx-auto">

            <h2 className="text-2xl font-bold text-center mb-6">
                🧠 AI Medical Report Generator
            </h2>

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >

                {/* 👤 Patient Info */}
                <h3 className="font-semibold text-lg">
                    👤 Patient Information
                </h3>

                <input
                    name="name"
                    placeholder="Full Name"
                    className="input"
                    onChange={handleChange}
                />

                <div className="flex gap-2">
                    <input
                        name="age"
                        placeholder="Age"
                        className="input w-1/3"
                        onChange={handleChange}
                    />

                    <input
                        name="phone"
                        placeholder="Phone"
                        className="input w-1/3"
                        onChange={handleChange}
                    />

                    <input
                        name="blood"
                        placeholder="Blood Group"
                        className="input w-1/3"
                        onChange={handleChange}
                    />
                </div>

                <div className="flex gap-2">
                    <select
                        name="gender"
                        className="input w-1/2"
                        onChange={handleChange}
                    >
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        <option value="other">Other</option>
                    </select>

                    <input
                        type="date"
                        name="dob"
                        className="input w-1/2"
                        onChange={handleChange}
                    />
                </div>

                {/* 🩺 Symptoms */}
                <h3 className="font-semibold text-lg">
                    🩺 Symptoms
                </h3>

                <textarea
                    name="symptoms"
                    placeholder="Describe symptoms..."
                    className="input"
                    required
                    onChange={handleChange}
                />

                <div className="flex gap-2">
                    <input
                        name="duration"
                        placeholder="Duration (e.g. 3 days)"
                        className="input w-1/2"
                        onChange={handleChange}
                    />

                    <select
                        name="severity"
                        className="input w-1/2"
                        onChange={handleChange}
                    >
                        <option value="low">Low</option>
                        <option value="moderate">Moderate</option>
                        <option value="high">High</option>
                    </select>
                </div>

                {/* 📊 Vitals */}
                <h3 className="font-semibold text-lg">
                    📊 Vitals
                </h3>

                <div className="grid grid-cols-2 gap-2">
                    <input
                        name="temperature"
                        placeholder="Temperature (°C)"
                        className="input"
                        onChange={handleChange}
                    />

                    <input
                        name="bp"
                        placeholder="BP (120/80)"
                        className="input"
                        onChange={handleChange}
                    />

                    <input
                        name="pulse"
                        placeholder="Pulse"
                        className="input"
                        onChange={handleChange}
                    />

                    <input
                        name="spo2"
                        placeholder="SpO2 (%)"
                        className="input"
                        onChange={handleChange}
                    />

                    <input
                        name="rr"
                        placeholder="Respiratory Rate"
                        className="input"
                        onChange={handleChange}
                    />

                    <input
                        name="weight"
                        placeholder="Weight (kg)"
                        className="input"
                        onChange={handleChange}
                    />
                </div>

                {/* 📁 Medical History */}
                <h3 className="font-semibold text-lg">
                    📁 Medical History
                </h3>

                <input
                    name="existing_conditions"
                    placeholder="Existing conditions (diabetes, etc.)"
                    className="input"
                    onChange={handleChange}
                />

                <input
                    name="allergies"
                    placeholder="Allergies"
                    className="input"
                    onChange={handleChange}
                />

                <input
                    name="past_surgeries"
                    placeholder="Past surgeries"
                    className="input"
                    onChange={handleChange}
                />

                {/* 📝 Notes */}
                <h3 className="font-semibold text-lg">
                    📝 Additional Notes
                </h3>

                <textarea
                    name="notes"
                    placeholder="Extra notes..."
                    className="input"
                    onChange={handleChange}
                />

                {/* 🚀 Submit */}
                <button
                    disabled={loading}
                    className={`w-full py-3 rounded-lg text-white font-semibold transition ${loading
                        ? 'bg-gray-400'
                        : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                >
                    {loading
                        ? 'Generating AI Report...'
                        : 'Generate AI Report'}
                </button>
            </form>
        </div>
    )
}