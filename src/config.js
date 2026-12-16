/**
 * Personalise the whole site from here.
 * You can also share a link with names in the URL:
 *   ?to=Alex&from=Sam
 */
export const siteConfig = {
  recipient: 'Vedika',
  sender: 'Your Favourite Human',
  occasion: 'holiday',
}

const cleanValue = (value, fallback, maxLength) => {
  const cleaned = (value || '').replace(/\s+/g, ' ').trim()
  return cleaned ? cleaned.slice(0, maxLength) : fallback
}

export function getPersonalization() {
  if (typeof window === 'undefined') return { ...siteConfig }

  const params = new URLSearchParams(window.location.search)
  const requestedOccasion = params.get('occasion')
  const occasion =
    requestedOccasion === 'valentine' || requestedOccasion === 'holiday'
      ? requestedOccasion
      : siteConfig.occasion
  return {
    recipient: cleanValue(params.get('to'), siteConfig.recipient, 26),
    sender: cleanValue(params.get('from'), siteConfig.sender, 32),
    occasion,
  }
}
