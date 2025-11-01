import events from '../../../data/events.json'
import RegisterPanel from '../../../components/RegisterPanel'
import Link from 'next/link'
import prisma from '../../generated/prisma/client'

export default async function EventDetails({ params }) {
    const e = await prisma.event.findUnique({
        where: { slug: params.slug },
        include: {
            organizer: true,
            type: true,
            format: true,
            location: true,
            timeslots: { select: { start: true } },
            _count: { select: { registrations: true } },
            audiences: { include: { audience: true } }
        }
    })
    if (!e) return <div className="py-10">Мероприятие не найдено.</div>
    const event = {
        id: e.id,
        slug: e.slug,
        title: e.title,
        type: e.type.name,
        format: e.format.name,
        organizer: e.organizer.name,
        timeslots: e.timeslots.map(t => t.start.toISOString()),
        location: { city: e.location.city, address: e.location.address },
        audience: e.audiences.map(x => x.audience.name),
        ovz: { allowed: e.ovzAllowed, notes: e.ovzNotes || '' },
        capacity: e.capacity,
        registered: e._count.registrations,
        registrationEnd: e.registrationEnd ? e.registrationEnd.toISOString() : null,
        externalRegistrationUrl: e.externalRegistrationUrl || ''
    }
// — Дальше используем текущий JSX (без изменений), просто передаём собранный объект event:
return (
<section className="py-4">
    <div className="mb-3">
        <Link href="/events" className="text-sm text-brand-steel hover:underline">← ко всем мероприятиям</Link></div>
        {/* ... тот же разметочный код, что и сейчас ... */}
        {!event.externalRegistrationUrl && <RegisterPanel event={event} />}
        </section>
        )
    }