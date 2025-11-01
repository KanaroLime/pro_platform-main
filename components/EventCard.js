import Link from "next/link"

export default function EventCard({ event }) {
  const free = Math.max(0, event.capacity - event.registered)
  const isExternal = Boolean(event.externalRegistrationUrl)

  return (
    <article className="card p-5 flex flex-col gap-3 h-full">
      <div className="flex items-center gap-2">
        <span className="badge">{event.type}</span>
        <span className="badge">{event.format}</span>
        {event.ovz?.allowed && <span className="badge">ОВЗ</span>}
      </div>
      <h3 className="text-lg font-semibold leading-snug">
        <Link href={`/events/${event.slug}`} className="hover:underline">
          {event.title}
        </Link>
      </h3>
      <div className="text-sm text-brand-steel">
        {new Date(event.timeslots[0]).toLocaleString('ru-RU', { day: '2-digit', month: 'long' })}{' '}
        {event.location.city}, {event.location.address}
      </div>

      <div className="mt-auto flex flex-col gap-3 text-sm">
        {!isExternal && event.capacity > 0 ? (
          <div className="flex items-center justify-between text-brand-steel">
            <span>Мест: {event.capacity}</span>
            <span>
              Свободно:{' '}
              <b className={free === 0 ? 'text-red-600' : ''}>{free}</b>
            </span>
          </div>
        ) : (
          <span className="text-brand-steel">Регистрация на внешней платформе</span>
        )}

        <div className="flex gap-2">
          <Link href={`/events/${event.slug}`} className="btn btn-ghost">
            Подробнее
          </Link>
          {isExternal ? (
            <a
              href={event.externalRegistrationUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Перейти к регистрации
            </a>
          ) : (
            <Link href={`/events/${event.slug}#register`} className="btn btn-primary">
              Зарегистрироваться
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
