import DashboardLayout from '../components/layout/DashboardLayout'

export default function HelpSupport() {
    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                <h1 className="text-3xl font-bold text-slate-800">Help & Support</h1>
                <p className="text-slate-500 mt-2">Get help with appointments, reports, and account issues.</p>

                <div className="mt-8 space-y-5">
                    <div className="p-5 rounded-2xl bg-slate-50">
                        <h2 className="font-bold text-slate-800">📅 Appointment Help</h2>
                        <p className="text-sm text-slate-500 mt-1">Learn how to book, confirm, or cancel appointments.</p>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-50">
                        <h2 className="font-bold text-slate-800">📋 Reports Support</h2>
                        <p className="text-sm text-slate-500 mt-1">Get support for AI reports and uploaded medical files.</p>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-50">
                        <h2 className="font-bold text-slate-800">📞 Contact Support</h2>
                        <p className="text-sm text-slate-500 mt-1">Email: support@medibridge.ai</p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}