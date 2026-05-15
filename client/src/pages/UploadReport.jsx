import { useLocation, useNavigate } from 'react-router-dom'
import API from '../services/api'
import { useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'

export default function UploadReport() {
    const location = useLocation()
    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)

    const reportData = location.state?.report

    // ✅ Upload Now
    const handleUploadNow = async () => {
        try {
            setLoading(true)

            await API.post('/reports/save', {
                symptoms: reportData.symptoms,
                triage: reportData.triage,
                extra: reportData.extra || {},
                file_name: 'AI Report'
            })

            alert('✅ Report Uploaded Successfully')

            navigate('/patient/dashboard')

        } catch (err) {
            console.log(err)
            alert('❌ Upload failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <DashboardLayout>

            <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-xl shadow">

                <h2 className="text-xl font-bold mb-4">📤 Upload Report</h2>

                <div className="bg-green-100 p-4 rounded mb-4">
                    <p className="text-green-700 font-semibold">
                        ✅ Your AI report is ready
                    </p>
                    <p className="text-sm text-gray-600">
                        Do you want to upload this report?
                    </p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={handleUploadNow}
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        {loading ? 'Uploading...' : 'Upload Now'}
                    </button>

                    <button
                        onClick={() => navigate('/patient/dashboard')}
                        className="bg-gray-400 px-4 py-2 rounded"
                    >
                        Upload Later
                    </button>
                </div>

            </div>

        </DashboardLayout>
    )
}