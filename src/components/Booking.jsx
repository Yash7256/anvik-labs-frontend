import { useState } from 'react'
import { Globe } from 'lucide-react'
import { SiteSection } from './SiteLayout'

// TODO: Replace with the real contact email before launch.
const CALL_EMAIL = 'hello@example.com'

const SLOT_HOURS = [9, 13, 17]
const DAYS_TO_SHOW = 5

function getTimeZoneInfo() {
  try {
    const now = new Date()
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
    const zoneName =
      new Intl.DateTimeFormat(undefined, { timeZone, timeZoneName: 'long' })
        .formatToParts(now)
        .find((part) => part.type === 'timeZoneName')?.value ?? timeZone
    const offset =
      new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'shortOffset' })
        .formatToParts(now)
        .find((part) => part.type === 'timeZoneName')?.value ?? ''

    return { timeZone, zoneName, offset }
  } catch {
    return { timeZone: 'UTC', zoneName: 'UTC', offset: 'UTC' }
  }
}

function buildSchedule(zoneName, offset) {
  const zoneLabel = offset && offset !== zoneName ? `${zoneName}, ${offset}` : zoneName
  const timeFormatter = new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })
  const dayFormatter = new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
  const longDayFormatter = new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  const now = new Date()
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  const days = []

  while (days.length < DAYS_TO_SHOW) {
    const weekday = cursor.getDay()

    if (weekday !== 0 && weekday !== 6) {
      const dayLong = longDayFormatter.format(cursor)
      const slots = SLOT_HOURS.map((hour) => {
        const slotDate = new Date(
          cursor.getFullYear(),
          cursor.getMonth(),
          cursor.getDate(),
          hour,
          0,
          0,
          0,
        )
        const label = timeFormatter.format(slotDate)
        const body = [
          'Hi Anvik Labs,',
          '',
          `I'd like to book a free call on ${dayLong} at ${label} (${zoneLabel}).`,
          '',
          'Name:',
          'Website:',
          'What I need help with:',
        ].join('\n')
        const href = `mailto:${CALL_EMAIL}?subject=${encodeURIComponent(
          'Book a free call',
        )}&body=${encodeURIComponent(body)}`

        return {
          label,
          href,
          ariaLabel: `Book a free call on ${dayLong} at ${label}`,
        }
      })

      days.push({
        key: `${cursor.getFullYear()}-${cursor.getMonth() + 1}-${cursor.getDate()}`,
        label: dayFormatter.format(cursor),
        longLabel: dayLong,
        slots,
      })
    }

    cursor.setDate(cursor.getDate() + 1)
  }

  return { zoneLabel, days }
}

export default function Booking() {
  const [schedule] = useState(() => {
    const { zoneName, offset } = getTimeZoneInfo()
    return buildSchedule(zoneName, offset)
  })

  return (
    <SiteSection
      id="contact"
      aria-labelledby="booking-title"
      className="px-1 py-20 text-center sm:py-24 lg:py-28"
    >
      <div>
        <span className="inline-flex rounded-full bg-accent-tint px-3 py-1 text-badge font-semibold text-accent">
          Book a free call
        </span>
        <h2
          id="booking-title"
          className="mt-5 text-h2 font-semibold text-text-primary md:text-h1"
        >
          Pick a time that works for you
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-paragraph-md text-text-secondary">
          A free intro call about your website, web app, or AI idea. Every slot below is shown in
          your local timezone.
        </p>
        <p className="mx-auto mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border border-hairline bg-surface px-4 py-2 text-paragraph-xs text-text-secondary sm:rounded-full">
          <Globe className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
          <span>
            Times shown in your timezone:{' '}
            <span className="font-semibold text-text-primary">{schedule.zoneLabel}</span>
          </span>
        </p>
      </div>

      <ol className="mt-10 grid grid-cols-2 gap-3 text-left sm:grid-cols-3 sm:gap-4 lg:mt-14 lg:grid-cols-5">
        {schedule.days.map((day) => (
          <li
            key={day.key}
            className="flex h-full flex-col rounded-2xl border border-hairline bg-surface p-3 shadow-soft sm:p-4"
          >
            <h3 className="text-paragraph-sm font-bold text-text-primary" aria-label={day.longLabel}>
              {day.label}
            </h3>
            <ul className="mt-3 flex flex-1 flex-col gap-2">
              {day.slots.map((slot) => (
                <li key={slot.label}>
                  <a
                    href={slot.href}
                    aria-label={slot.ariaLabel}
                    className="flex w-full items-center justify-center rounded-full border border-hairline bg-background px-2 py-2 text-button-sm text-text-primary transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent-tint hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-3"
                  >
                    {slot.label}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </SiteSection>
  )
}
