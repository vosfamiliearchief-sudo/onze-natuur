interface Props {
  label: string
  active?: boolean
  onClick?: () => void
}

export default function Chip({ label, active, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`card inline-flex items-center text-sm px-3 py-1 font-medium transition-colors ${
        active
          ? 'accent-bg text-white'
          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
    >
      {label}
    </button>
  )
}
