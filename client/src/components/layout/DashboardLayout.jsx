import { useState } from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import AppFooter from './AppFooter'

export default function DashboardLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    const toggleSidebar = () => setSidebarOpen(prev => !prev)
    const closeSidebar = () => setSidebarOpen(false)

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">

            {/* Sticky Navbar — receives open state for animated hamburger */}
            <Navbar
                onMenuToggle={toggleSidebar}
                sidebarOpen={sidebarOpen}
            />

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar — slides in/out */}
                <Sidebar open={sidebarOpen} onClose={closeSidebar} />

                {/* Main content — shifts right on md when sidebar is open */}
                <div
                    className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ${sidebarOpen ? 'md:ml-[240px]' : 'md:ml-0'}`}
                >
                    <main className="flex-1 overflow-y-auto px-5 py-6 md:px-8 page-enter">
                        {children}
                    </main>
                    <AppFooter />
                </div>
            </div>
        </div>
    )
}