import { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import API from '../services/api'

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const res = await API.get('/notifications')
                setNotifications(res.data?.notifications || [])
            } catch (err) {
                console.log(err)
            } finally {
                setLoading(false)
            }
        }

        fetchNotifications()
    }, [])

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-slate-800 mb-6">
                    Notifications
                </h1>

                {loading ? (
                    <div className="section-card p-6">Loading...</div>
                ) : notifications.length === 0 ? (
                    <div className="section-card p-6 text-slate-500">
                        No notifications found
                    </div>
                ) : (
                    <div className="space-y-4">
                        {notifications.map((n) => (
                            <div
                                key={n.id}
                                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm"
                            >
                                <h3 className="font-bold text-slate-800">
                                    {n.title}
                                </h3>

                                <p className="text-slate-500 text-sm mt-1">
                                    {n.message}
                                </p>

                                <p className="text-xs text-slate-400 mt-3">
                                    {new Date(n.created_at).toLocaleString('en-IN')}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}