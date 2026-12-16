export const siteConfig = {
  occasion: 'holiday',
}

export function getPersonalization() {
  if (typeof window === 'undefined') return { ...siteConfig }

  const params = new URLSearchParams(window.location.search)
  const requestedOccasion = params.get('occasion')
  const occasion =
    requestedOccasion === 'valentine' || requestedOccasion === 'holiday'
      ? requestedOccasion
      : siteConfig.occasion
  return { occasion }
}
