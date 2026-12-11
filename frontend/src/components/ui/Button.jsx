/**
 * Tombol dasar GeoTron.
 *
 * Props:
 * - variant: 'primary' | 'secondary' | 'ghost' | 'danger'
 * - size: 'sm' | 'md'
 * - disabled: menonaktifkan tombol.
 * - type: default 'button'; gunakan 'submit' pada form.
 * - onClick, className, children: standar React.
 */

const VARIANTS = {
  primary:
    'bg-accent text-slate-950 hover:bg-cyan-300 focus-visible:outline-accent',
  secondary:
    'bg-surface-overlay text-slate-100 border border-slate-700 hover:border-accent focus-visible:outline-accent',
  ghost:
    'bg-transparent text-slate-300 hover:bg-slate-800/60 focus-visible:outline-accent',
  danger: 'bg-rose-600 text-white hover:bg-rose-500 focus-visible:outline-rose-400',
}

const SIZES = {
  sm: 'px-2.5 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  className = '',
  onClick,
  children,
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      {children}
    </button>
  )
}
