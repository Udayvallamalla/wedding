export function IconButton({ label, onClick, children }) {
  return (
    <button
      className="grid h-10 w-10 place-items-center rounded-full border border-[#dcbf9d] bg-white/65 text-[#5e1230] backdrop-blur-xl transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-[#ffd8aa]"
      aria-label={label}
      title={label}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  )
}
