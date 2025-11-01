// prisma/seed.js
import { PrismaClient } from '@prisma/client'
import fs from 'fs/promises'
const prisma = new PrismaClient()

const splitList = (s) => (s || '')
    .split(',')
    .map(x => x.trim())
    .filter(Boolean)

async function main() {
    const raw = JSON.parse(await fs.readFile('data/events.json', 'utf8'))

    for (const e of raw) {
        const [type, format, organizer, location] = await Promise.all([
            prisma.eventType.upsert({ where: { name: e.type }, update: {}, create: { name:e.type } }),
            prisma.eventFormat.upsert({ where: { name: e.format }, update: {}, create: {name: e.format } }),
            prisma.organizer.upsert({ where: { name: e.organizer }, update: {}, create: {name: e.organizer } }),
            prisma.location.upsert({
                where: { city_address: { city: e.location.city, address: e.location.address }
            },
            update: {},
            create: { city: e.location.city, address: e.location.address }
        })
    ])
    // событие
    const event = await prisma.event.upsert({
        where: { slug: e.slug },
        update: {
            title: e.title,
            organizerId: organizer.id,
            typeId: type.id,
            formatId: format.id,
            locationId: location.id,
            capacity: e.capacity ?? 0,
            registrationEnd: e.registrationEnd ? new Date(e.registrationEnd) : null,
            externalRegistrationUrl: e.externalRegistrationUrl || null,
            ovzAllowed: Boolean(e.ovz?.allowed),
            ovzNotes: e.ovz?.notes || null
        },
        create: {
            id: e.id, // сохраняем прежние id из JSON для совместимости с фронтом
            slug: e.slug,
            title: e.title,
            organizerId: organizer.id,
            typeId: type.id,
            formatId: format.id,
            locationId: location.id,
            capacity: e.capacity ?? 0,
            registrationEnd: e.registrationEnd ? new Date(e.registrationEnd) : null,
            externalRegistrationUrl: e.externalRegistrationUrl || null,
            ovzAllowed: Boolean(e.ovz?.allowed),
            ovzNotes: e.ovz?.notes || null
        }
    })
    // слоты
    await prisma.timeslot.deleteMany({ where: { eventId: event.id } })
    await prisma.timeslot.createMany({
        data: (e.timeslots || []).map(ts => ({ eventId: event.id, start: new Date(ts) }))
    })
    // целевая аудитория
    if (Array.isArray(e.audience)) {
        for (const name of e.audience) {
            const a = await prisma.audience.upsert({ where: { name }, update: {}, create: {name } })
            await prisma.eventAudience.upsert({where: { eventId_audienceId: { eventId: event.id, audienceId: a.id } },
                update: {},
                create: { eventId: event.id, audienceId: a.id }
            })
        }
    }
    // категории ОВЗ
    if (e.ovz?.allowed && e.ovz?.notes) {
        for (const name of splitList(e.ovz.notes)) {
            const c = await prisma.oVZCategory.upsert({ where: { name }, update: {}, create: { name } })
                await prisma.eventOVZCategory.upsert({
                    where: { eventId_ovzCategoryId: { eventId: event.id, ovzCategoryId: c.id } }, update: {}, create: { eventId: event.id, ovzCategoryId: c.id }
                })
            }
        }
    }
    main()
    .then(() => prisma.$disconnect())
    .catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1)
    })
}