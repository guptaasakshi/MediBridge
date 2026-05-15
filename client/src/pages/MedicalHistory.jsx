import { useEffect, useState } from 'react'
import API from '../services/api'
import DashboardLayout from '../components/layout/DashboardLayout'

export default function MedicalHistory() {
    const [reports, setReports] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchReports()
    }, [])

    const fetchReports = async () => {
        try {
            const res = await API.get('/reports/my')
            const uniqueReports = Object.values(
                res.data.reports.reduce((acc, report) => {
                    acc[report.report_url] = report
                    return acc
                }, {})
            )

            setReports(uniqueReports)
        } catch (err) {
            console.log(err)
            alert('❌ Failed to load reports')
        } finally {
            setLoading(false)
        }
    }

    // ✅ Send to Doctor
    const handleSendToDoctor = async (reportId) => {
        try {
            // Optimistic UI update (fast feel)
            setReports(prev =>
                prev.map(r =>
                    r.id === reportId ? { ...r, status: 'sending' } : r
                )
            )

            await API.post('/reports/send', {
                reportId,
                doctorId: 1 // 🔥 later dynamic karenge
            })

            // ✅ Update status after success
            setReports(prev =>
                prev.map(r =>
                    r.id === reportId ? { ...r, status: 'sent' } : r
                )
            )

            alert('✅ Report sent to doctor')

        } catch (err) {
            console.log(err)

            // ❌ revert UI if failed
            setReports(prev =>
                prev.map(r =>
                    r.id === reportId ? { ...r, status: 'generated' } : r
                )
            )

            alert('❌ Failed to send')
        }
    }

    // ✅ SAFE PARSE FUNCTION
    const getReportData = (data) => {
        if (!data) return {}

        if (typeof data === 'string') {
            try {
                return JSON.parse(data)
            } catch {
                return {}
            }
        }

        return data
    }

    return (
        <DashboardLayout>

            {/* HEADER */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold">📁 Medical History</h1>
                <p className="text-gray-500 text-sm">
                    All your past reports & health records
                </p>
            </div>

            {/* LOADING */}
            {loading && (
                <div className="text-center py-10">
                    Loading reports...
                </div>
            )}

            {/* EMPTY STATE */}
            {!loading && reports.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                    No reports found
                </div>
            )}

            {/* REPORT LIST */}
            <div className="grid md:grid-cols-2 gap-5">

                {reports.map((report) => {

                    const data = getReportData(report.report_data)

                    return (
                        <div
                            key={report.id}
                            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
                        >

                            {/* TOP */}
                            <div className="flex justify-between items-center mb-3">
                                <h2 className="font-semibold">
                                    🧾 Report #{report.id}
                                </h2>

                                <span className={`text-xs px-2 py-1 rounded 
    ${report.status === 'generated'
                                        ? 'bg-blue-100 text-blue-600'
                                        : report.status === 'sent'
                                            ? 'bg-green-100 text-green-600'
                                            : report.status === 'sending'
                                                ? 'bg-gray-100 text-gray-600'
                                                : 'bg-yellow-100 text-yellow-600'
                                    }`}>
                                    {report.status}
                                </span>
                            </div>

                            {/* DATE */}
                            <p className="text-sm text-gray-500 mb-2">
                                📅 {new Date(report.created_at).toLocaleDateString()}
                            </p>

                            {/* SYMPTOMS */}
                            <p className="text-sm text-gray-700 mb-2">
                                🩺 <b>Symptoms:</b> {data?.symptoms || 'N/A'}
                            </p>

                            {/* AI RESULT */}
                            {data?.triage && (
                                <div className="text-sm text-gray-600 mb-3">
                                    🤖 <b>Risk:</b> {data.triage.risk_level} <br />
                                    🏥 <b>Dept:</b> {data.triage.suggested_department}
                                </div>
                            )}

                            {/* BUTTONS */}
                            <div className="flex gap-2 mt-4 flex-wrap">

                                {/* VIEW PDF */}
                                {report.report_url && (
                                    <a
                                        href={`http://localhost:5000${report.report_url}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                                    >
                                        View PDF
                                    </a>
                                )}
                                {/* VIEW PDF */}

                                {/* SEND TO DOCTOR */}
                                {/* SEND TO DOCTOR */}
                                {report.status !== 'sent' && (
                                    <button
                                        onClick={() => handleSendToDoctor(report.id)}
                                        disabled={report.status === 'sending'}
                                        className={`px-3 py-1 rounded text-sm text-white 
        ${report.status === 'sending'
                                                ? 'bg-gray-400 cursor-not-allowed'
                                                : 'bg-green-600 hover:bg-green-700'
                                            }`}
                                    >
                                        {report.status === 'sending'
                                            ? 'Sending...'
                                            : 'Send to Doctor'}
                                    </button>
                                )}

                                {report.report_url && (
                                    <a
                                        href={`http://localhost:5000${report.report_url}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                                    >
                                        View Updated PDF
                                    </a>
                                )}


                            </div>

                        </div>
                    )
                })}

            </div>

        </DashboardLayout>
    )
}