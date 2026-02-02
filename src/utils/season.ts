export type Season = 'Lente' | 'Zomer' | 'Herfst' | 'Winter'

export function getCurrentSeason(): Season {
  const month = new Date().getMonth() // 0-11
  if (month >= 2 && month <= 4) return 'Lente'
  if (month >= 5 && month <= 7) return 'Zomer'
  if (month >= 8 && month <= 10) return 'Herfst'
  return 'Winter'
}

export function getSeasonFromDate(iso: string): Season {
  const month = new Date(iso).getMonth()
  if (month >= 2 && month <= 4) return 'Lente'
  if (month >= 5 && month <= 7) return 'Zomer'
  if (month >= 8 && month <= 10) return 'Herfst'
  return 'Winter'
}
