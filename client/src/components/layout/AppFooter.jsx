export default function AppFooter() {
    return (
        <footer className="border-t border-white/10 bg-white/60 backdrop-blur-md">
            <div className="max-w-full px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
                <p className="text-xs text-slate-400">
                    © {new Date().getFullYear()}{' '}
                    <span style={{ fontFamily: "'Sora', sans-serif" }} className="font-semibold text-slate-500">
                        Medi<span className="text-teal-600">Bridge</span> AI
                    </span>
                    {' '}· All rights reserved.
                </p>
                <div className="flex items-center gap-5">
                    {['Privacy Policy', 'Terms of Use', 'Help & Support'].map(l => (
                        <a
                            key={l}
                            href="#"
                            className="text-xs text-slate-400 hover:text-teal-600 transition-colors font-medium"
                        >
                            {l}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    )
}