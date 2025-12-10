/**
 * Get translation key for a badge
 * Maps Vietnamese badge text to i18n translation keys
 * 
 * @param badge - Vietnamese badge text
 * @returns Translation key or original badge if not found
 * 
 * @example
 * getBadgeTranslationKey('Xu huong') // returns 'video.badgeTrending'
 * getBadgeTranslationKey('Unknown') // returns 'Unknown'
 */
export const getBadgeTranslationKey = (badge: string): string => {
  const badgeMap: Record<string, string> = {
    'Xu huong': 'video.badgeTrending',
    'Moi': 'video.badgeNew',
    'Hot': 'video.badgeHot',
    'Hang ngay': 'video.badgeDaily',
    'Da luu': 'video.badgeSaved',
    'Angel AI': 'video.badgeAI',
    'Tin nhanh': 'video.badgeBreaking',
  }
  
  return badgeMap[badge] || badge
}

/**
 * Get CSS class name for a badge
 * Maps Vietnamese badge text to CSS class names for styling
 * 
 * @param badge - Vietnamese badge text
 * @returns CSS class name or 'default' if not found
 * 
 * @example
 * getBadgeClass('Hot') // returns 'hot'
 * getBadgeClass('Unknown') // returns 'default'
 */
export const getBadgeClass = (badge: string): string => {
  const classMap: Record<string, string> = {
    'Xu huong': 'trending',
    'Moi': 'new',
    'Hot': 'hot',
    'Hang ngay': 'daily',
    'Da luu': 'saved',
    'Angel AI': 'ai',
    'Tin nhanh': 'breaking',
  }
  
  return classMap[badge] || 'default'
}
