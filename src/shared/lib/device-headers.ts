function getBrowser(): string {
  const ua = navigator.userAgent
  if (ua.includes('Firefox')) return 'Firefox'
  if (ua.includes('Edg')) return 'Edge'
  if (ua.includes('Chrome')) return 'Chrome'
  if (ua.includes('Safari')) return 'Safari'
  return 'Unknown'
}

function getOperatingSystem(): string {
  const ua = navigator.userAgent
  if (ua.includes('Windows')) return 'Windows'
  if (ua.includes('Mac OS')) return 'macOS'
  if (ua.includes('Linux')) return 'Linux'
  if (ua.includes('Android')) return 'Android'
  if (ua.includes('iPhone') || ua.includes('iPad')) return 'iOS'
  return 'Unknown'
}

function getDeviceType(): string {
  const ua = navigator.userAgent
  if (ua.includes('Mobile') || ua.includes('Android')) return 'mobile'
  if (ua.includes('Tablet') || ua.includes('iPad')) return 'tablet'
  return 'desktop'
}

export function getDeviceHeaders() {
  return {
    'x-ipaddress': '0.0.0.0',
    'x-operatingsystem': getOperatingSystem(),
    'x-browser': getBrowser(),
    'x-type': getDeviceType(),
  }
}
