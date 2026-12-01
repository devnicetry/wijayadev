import { useEffect, useState } from 'react'
import { site } from '../content'

function formatJakartaTime() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: site.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date())
}

export function useJakartaTime() {
  const [time, setTime] = useState(formatJakartaTime)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(formatJakartaTime())
    }, 15_000)

    return () => window.clearInterval(interval)
  }, [])

  return time
}
