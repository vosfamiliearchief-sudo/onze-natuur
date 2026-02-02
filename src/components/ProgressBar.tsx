interface Props {
  current: number
  target: number
  label?: string
}

export default function ProgressBar({ current, target, label }: Props) {
  const pct = Math.min(100, Math.round((current / target) * 100))
  return (
    <div className="w-full">
      {label && <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{label}</p>}
      <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div className="h-full accent-bg transition-all duration-500 rounded-full" style={{ width: `${pct}%` }} />
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
        {current} / {target}
      </p>
    </div>
  )
}
