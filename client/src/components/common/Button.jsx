export default function Button({
    children,
    text,
    onClick,
    variant = 'primary',
    size = 'md',
    icon,
    disabled = false,
    className = '',
    type = 'button',
}) {
    const label = children || text

    const base =
        'inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
        primary: 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500 shadow-sm',
        secondary: 'bg-slate-100 hover:bg-slate-200 text-slate-700 focus:ring-slate-400',
        danger: 'bg-red-500 hover:bg-red-600 text-white focus:ring-red-400',
        ghost: 'bg-transparent hover:bg-slate-100 text-slate-600 focus:ring-slate-300',
        outline: 'border border-slate-300 hover:bg-slate-50 text-slate-700 focus:ring-slate-300',
        success: 'bg-emerald-500 hover:bg-emerald-600 text-white focus:ring-emerald-400',
    }

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2.5 text-sm',
        lg: 'px-6 py-3 text-base',
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
        >
            {icon && <span>{icon}</span>}
            {label}
        </button>
    )
}