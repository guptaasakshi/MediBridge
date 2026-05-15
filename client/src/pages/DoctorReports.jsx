import { useEffect, useState } from 'react'
import API from '../services/api'
import DashboardLayout from '../components/layout/DashboardLayout'

export default function DoctorReports() {
    const [reports, setReports] = useState([])
    const [loading, setLoading] = useState(true)
    const [notes, setNotes] = useState({})

    useEffect(() => {
        fetchReports()
    }, [])

    const fetchReports = async () => {
        try {
            const res = await API.get('/reports/doctor') // ✅ FIXED
            setReports(res.data.reports || [])
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    // const openPDF = (url) => {
    //     window.open(`http://localhost:5000${url}`, '_blank')
    // }
    const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

    const openPDF = (url) => {
        window.open(`${BASE_URL}${url}`, '_blank')
    }

    const updateStatus = async (id, status) => {
        await API.post('/reports/update-status', {
            reportId: id,
            status
        })
        fetchReports()
    }

    const saveNotes = async (reportId) => {
        try {
            await API.post('/reports/notes', {
                reportId,
                notes: notes[reportId]
            })

            alert('✅ Notes saved')
        } catch (err) {
            console.log(err)
            alert('❌ Error saving notes')
        }
    }

    if (loading) {
        return <p className="text-center mt-10 text-slate-500">Loading reports...</p>
    }

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto">

                <h1 className="text-2xl font-bold text-slate-800 mb-6">
                    Patient Reports
                </h1>

                {reports.length === 0 ? (
                    <p className="text-slate-500">No reports received yet.</p>
                ) : (
                    <div className="space-y-4">

                        {reports.map((report) => (
                            <div
                                key={report.id}
                                className="bg-white p-5 rounded-xl shadow border border-slate-200"
                            >

                                {/* TOP INFO */}
                                <div className="flex justify-between items-center mb-3">
                                    <div>
                                        <p className="font-semibold text-slate-800">
                                            {report.report_name}
                                        </p>

                                        <p className="text-sm text-slate-500">
                                            {new Date(report.created_at).toLocaleString()}
                                        </p>

                                        <p className="text-xs mt-1">
                                            Status:
                                            <span className="ml-1 font-semibold text-teal-600">
                                                {report.status}
                                            </span>
                                        </p>
                                    </div>

                                    {/* BUTTONS */}
                                    <div className="flex gap-2 flex-wrap">

                                        {report.report_url && (
                                            <button
                                                onClick={() => openPDF(report.report_url)}
                                                className="px-3 py-1.5 bg-blue-500 text-white rounded-lg text-sm"
                                            >
                                                View PDF
                                            </button>
                                        )}

                                        <button
                                            onClick={() => updateStatus(report.id, 'approved')}
                                            className="bg-green-600 text-white px-3 py-1 rounded text-sm"
                                        >
                                            Approve
                                        </button>

                                        <button
                                            onClick={() => updateStatus(report.id, 'rejected')}
                                            className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                                        >
                                            Reject
                                        </button>

                                    </div>
                                </div>

                                {/* 🔥 DOCTOR PRESCRIPTION BOX */}
                                <textarea
                                    placeholder="Write prescription..."
                                    value={notes[report.id] || ''}
                                    onChange={(e) =>
                                        setNotes({
                                            ...notes,
                                            [report.id]: e.target.value
                                        })
                                    }
                                    className="w-full border p-2 rounded mt-3"
                                />

                                <button
                                    onClick={() => saveNotes(report.id)}
                                    className="bg-purple-600 text-white px-3 py-1 rounded text-sm mt-2"
                                >
                                    Save Prescription
                                </button>

                            </div>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}