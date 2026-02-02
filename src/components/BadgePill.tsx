interface Props {
  icon: string
  name: string
  earned: boolean
}

export default function BadgePill({ icon, name, earned }: Props) {
  return (
    <div
      className={`card inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all ${
        earned
          ? 'accent-bg-light accent-text border accent-border'
          : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 border border-gray-200 dark:border-gray-600 opacity-60'
      }`}
    >
      <span className="text-lg">{icon}</span>
      <span>{name}</span>
      {earned && <span className="text-xs">&#10003;</span>}
    </div>
  )
}
