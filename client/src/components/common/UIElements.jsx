// ===============================
// UPDATED UIElements.jsx
// ===============================

// ===============================
// STATUS BADGE
// ===============================
export function StatusBadge({ status }) {

    const normalized =
        status?.toLowerCase()?.trim()

    const map = {

        reviewed: 'badge-green',

        pending: 'badge-yellow',

        critical: 'badge-red',

        scheduled: 'badge-blue',

        confirmed: 'badge-green',

        approved: 'badge-green',

        completed: 'badge-green',

        cancelled: 'badge-slate',

        rejected: 'badge-red',

        urgent: 'badge-red',

        normal: 'badge-green',

        active: 'badge-green',

        inactive: 'badge-slate',

        high: 'badge-red',

        medium: 'badge-yellow',

        low: 'badge-blue',
    }

    const cls =
        map[normalized] || 'badge-slate'

    return (

        <span
            className={`badge ${cls}`}
        >
            {status}
        </span>

    )
}

// ===============================
// METRIC CARD
// ===============================
export function MetricCard({
    title,
    value,
    sub,
    icon,
    accent = 'blue',
    trend
}) {

    const accents = {

        blue: {
            bg: 'bg-blue-50',
            text: 'text-blue-600',
            ring: 'ring-blue-100'
        },

        green: {
            bg: 'bg-emerald-50',
            text: 'text-emerald-600',
            ring: 'ring-emerald-100'
        },

        red: {
            bg: 'bg-red-50',
            text: 'text-red-600',
            ring: 'ring-red-100'
        },

        yellow: {
            bg: 'bg-yellow-50',
            text: 'text-yellow-600',
            ring: 'ring-yellow-100'
        },

        purple: {
            bg: 'bg-purple-50',
            text: 'text-purple-600',
            ring: 'ring-purple-100'
        },

        slate: {
            bg: 'bg-slate-50',
            text: 'text-slate-500',
            ring: 'ring-slate-100'
        },
    }

    const a =
        accents[accent] || accents.blue

    return (

        <div className="metric-card">

            <div className="flex items-start justify-between mb-3">

                <span className="text-sm font-medium text-slate-500">
                    {title}
                </span>

                {icon && (

                    <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ring-1 ${a.bg} ${a.ring}`}
                    >

                        <span
                            className={`text-lg ${a.text}`}
                        >
                            {icon}
                        </span>

                    </div>

                )}

            </div>

            <div className="text-2xl font-bold text-slate-800 font-sora">
                {value}
            </div>

            {sub && (
                <p className="text-xs text-slate-400 mt-1">
                    {sub}
                </p>
            )}

            {trend && (

                <p
                    className={`text-xs mt-1 font-medium ${trend.up
                            ? 'text-emerald-600'
                            : 'text-red-500'
                        }`}
                >
                    {trend.up ? '↑' : '↓'} {trend.label}
                </p>

            )}

        </div>

    )
}

// ===============================
// EMPTY STATE
// ===============================
export function EmptyState({
    icon = '📭',
    title = 'Nothing here yet',
    desc = ''
}) {

    return (

        <div className="flex flex-col items-center justify-center py-14 text-center">

            <div className="text-5xl mb-4">
                {icon}
            </div>

            <p className="text-slate-700 font-semibold text-base">
                {title}
            </p>

            {desc && (

                <p className="text-slate-400 text-sm mt-1 max-w-xs">
                    {desc}
                </p>

            )}

        </div>

    )
}

// ===============================
// ALERT BANNER
// ===============================
export function AlertBanner({
    type = 'blue',
    icon,
    title,
    desc
}) {

    const types = {

        red: 'alert-red',

        yellow: 'alert-yellow',

        blue: 'alert-blue',

        green: 'alert-green',
    }

    return (

        <div
            className={`alert-banner ${types[type]}`}
        >

            {icon && (
                <span className="text-xl mt-0.5">
                    {icon}
                </span>
            )}

            <div>

                {title && (
                    <p className="font-semibold text-sm">
                        {title}
                    </p>
                )}

                {desc && (
                    <p className="text-sm opacity-80 mt-0.5">
                        {desc}
                    </p>
                )}

            </div>

        </div>

    )
}

// ===============================
// SECTION HEADER
// ===============================
export function SectionHeader({
    title,
    action
}) {

    return (

        <div className="flex items-center justify-between mb-4">

            <h2 className="text-base font-semibold text-slate-800">
                {title}
            </h2>

            {action && <span>{action}</span>}

        </div>

    )
}