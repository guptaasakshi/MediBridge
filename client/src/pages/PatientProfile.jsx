// src/pages/PatientProfile.jsx

import { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'

const initialState = {
    age: '',
    gender: 'female',
    phone: '',
    blood_group: '',
    address: '',
}

export default function PatientProfile() {
    const { user } = useAuth()

    const [form, setForm] = useState(initialState)
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const fetchProfile = async () => {
        try {
            setLoading(true)
            setError('')

            const res = await API.get('/patients/profile')

            const profile = res.data?.profile

            if (profile) {
                setForm({
                    age: profile.age || '',
                    gender: profile.gender || 'female',
                    phone: profile.phone || '',
                    blood_group: profile.blood_group || '',
                    address: profile.address || '',
                })
            }
        } catch (err) {
            console.log('FETCH PATIENT PROFILE ERROR => ', err)

            // profile not found ho to form empty hi rahega
            if (err.response?.status !== 404) {
                setError(
                    err.response?.data?.message ||
                    'Failed to load profile'
                )
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProfile()
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }))

        setError('')
        setMessage('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!form.phone.trim()) {
            setError('Phone number is required')
            return
        }

        if (form.phone.trim().length < 10) {
            setError('Please enter a valid phone number')
            return
        }

        try {
            setSaving(true)
            setError('')
            setMessage('')

            const payload = {
                age: form.age ? Number(form.age) : null,
                gender: form.gender,
                phone: form.phone.trim(),
                blood_group: form.blood_group.trim(),
                address: form.address.trim(),
            }

            const res = await API.post('/patients/profile', payload)

            setMessage(res.data?.message || 'Profile saved successfully')

            if (res.data?.profile) {
                const profile = res.data.profile

                setForm({
                    age: profile.age || '',
                    gender: profile.gender || 'female',
                    phone: profile.phone || '',
                    blood_group: profile.blood_group || '',
                    address: profile.address || '',
                })
            } else {
                await fetchProfile()
            }
        } catch (err) {
            console.log('SAVE PATIENT PROFILE ERROR => ', err)

            setError(
                err.response?.data?.message ||
                'Failed to save profile. Please try again.'
            )
        } finally {
            setSaving(false)
        }
    }

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto">
                <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-7">

                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-slate-800">
                            Patient Profile
                        </h1>

                        <p className="text-slate-500 text-sm mt-2">
                            Welcome, {user?.name || user?.email}. Complete your details to book appointments faster.
                        </p>
                    </div>

                    {loading ? (
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-500">
                            Loading profile...
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                <div>
                                    <label className="block text-sm font-semibold text-slate-600 mb-2">
                                        Age
                                    </label>

                                    <input
                                        type="number"
                                        name="age"
                                        value={form.age}
                                        onChange={handleChange}
                                        placeholder="Enter age"
                                        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-600 mb-2">
                                        Gender
                                    </label>

                                    <select
                                        name="gender"
                                        value={form.gender}
                                        onChange={handleChange}
                                        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                                    >
                                        <option value="female">Female</option>
                                        <option value="male">Male</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-600 mb-2">
                                    Phone *
                                </label>

                                <input
                                    type="text"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-600 mb-2">
                                    Blood Group
                                </label>

                                <select
                                    name="blood_group"
                                    value={form.blood_group}
                                    onChange={handleChange}
                                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                                >
                                    <option value="">Select blood group</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-600 mb-2">
                                    Address
                                </label>

                                <textarea
                                    name="address"
                                    value={form.address}
                                    onChange={handleChange}
                                    rows={4}
                                    placeholder="Enter address"
                                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                                />
                            </div>

                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm">
                                    {error}
                                </div>
                            )}

                            {message && (
                                <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm">
                                    {message}
                                </div>
                            )}

                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl transition"
                                >
                                    {saving ? 'Saving...' : 'Save Profile'}
                                </button>

                                <button
                                    type="button"
                                    onClick={fetchProfile}
                                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-6 py-3 rounded-xl transition"
                                >
                                    Refresh
                                </button>
                            </div>

                        </form>
                    )}
                </div>
            </div>
        </DashboardLayout>
    )
}