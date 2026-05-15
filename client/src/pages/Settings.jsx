import DashboardLayout from '../components/layout/DashboardLayout'

export default function Settings() {
    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
                <p className="text-slate-500 mt-2">Manage your MediBridge account settings.</p>

                <div className="mt-8 space-y-5">
                    <div className="p-5 rounded-2xl bg-slate-50">
                        <h2 className="font-bold text-slate-800">Account</h2>
                        <p className="text-sm text-slate-500 mt-1">Update profile, email, and role-based settings.</p>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-50">
                        <h2 className="font-bold text-slate-800">Notifications</h2>
                        <p className="text-sm text-slate-500 mt-1">Control appointment and report alerts.</p>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-50">
                        <h2 className="font-bold text-slate-800">Privacy & Security</h2>
                        <p className="text-sm text-slate-500 mt-1">Manage password and data privacy options.</p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}