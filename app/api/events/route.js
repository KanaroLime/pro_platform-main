import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const q = (searchParams.get('query') ?? '').trim()
  const type = searchParams.get('type')
  const format = searchParams.get('format')
  const ovz = searchParams.get('ovz')

  const where = {
    AND: [
      q ? {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { location: {
              OR: [
                { city: { contains: q, mode: 'insensitive' } },
                { address: { contains: q, mode: 'insensitive' } }
              ]
            }
          }
        ]
      } : {},
      type && type !== 'все' ? { type: { name: type } } : {},
      format && format !== 'все' ? { format: { name: format } } : {},
      ovz === 'да' ? { ovzAllowed: true } : ovz === 'нет' ? { ovzAllowed: false } : {}
    ]
  }

  const rows = await prisma.event.findMany({
    where,
    include: {
      organizer: true,
      type: true,
      format: true,
      location: true,
      timeslots: { select: { start: true } },
      _count: { select: { registrations: true } }
    }
  })

  const events = rows.map(e => ({
    id: e.id,
    slug: e.slug,
    title: e.title,
    type: e.type.name,
    format: e.format.name,
    organizer: e.organizer.name,
    timeslots: e.timeslots.map(t => t.start.toISOString()),
    location: { city: e.location.city, address: e.location.address },
    audience: [],
    ovz: { allowed: e.ovzAllowed, notes: e.ovzNotes || '' },
    capacity: e.capacity,
    registered: e._count.registrations,
    registrationEnd: e.registrationEnd ? e.registrationEnd.toISOString() : null,
    externalRegistrationUrl: e.externalRegistrationUrl || ''
  }))
  .sort((a, b) => new Date(a.timeslots[0]) - new Date(b.timeslots[0]))

  return NextResponse.json(events, { headers: { 'Cache-Control': 'no-store' } })
}