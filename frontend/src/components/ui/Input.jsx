/**
 * Input teks dengan label.
 *
 * Props standar terus diteruskan ke elemen <input>
 * (value, onChange, placeholder, type, dll).
 */

export default function Input({ label, id, className = '', ...props }) {
  return (
    <label className="block" htmlFor={id}>
      {label ? (
        <span className="mb-1 block text-xs font-medium text-slate-400">
          {label}
        </span>
      ) : null}
      <input
        id={id}
        className={`w-full rounded-md border border-slate-700 bg-surface px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-accent focus:outline-none ${className}`}
        {...props}
      />
    </label>
  )
}
