export const findLastSegment = (location: { pathname: string }) => {
  const segments = location.pathname.split('/').filter(Boolean)
  return segments.length ? segments[segments.length - 1] : ''
}
