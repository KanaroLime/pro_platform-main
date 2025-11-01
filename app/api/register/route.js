// app/api/register/route.js
import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
export async function POST(req) {
    const { eventId, slot, fullName, email, phone } = await req.json() || {}
    if (!eventId || !fullName || !email) {
        return NextResponse.json({ message: 'Некорректные данные' }, { status: 400 })
    }
    try {
        const result = await prisma.$transaction(async (tx) => {
            const event = await tx.event.findUnique({
                where: { id: eventId },
                select: { capacity: true, registrationEnd: true, externalRegistrationUrl: true}
            })
            if (!event) throw new Error('EVENT_NOT_FOUND')
                if (event.externalRegistrationUrl) throw new Error('EXTERNAL_ONLY')
                    if (event.registrationEnd && new Date() > event.registrationEnd) throw new
            Error('DEADLINE')
            const ts = slot
            ? await tx.timeslot.findFirst({ where: { eventId, start: new Date(slot) },
            select: { id: true } }): null
            const count = await tx.registration.count({ where: { eventId, status: 'CONFIRMED'} })
            if (event.capacity > 0 && count >= event.capacity) throw new Error('FULL')
                const participant = await tx.participant.upsert({
            where: { email },
            update: { fullName, phone },
            create: { fullName, email, phone }
        })
        const reg = await tx.registration.create({
            data: {
                eventId,
                timeslotId: ts?.id ?? null,
                participantId: participant.id,
                status: 'CONFIRMED'
            }
        })
        const newCount = await tx.registration.count({ where: { eventId, status:'CONFIRMED' } })
        return { regId: reg.id, registered: newCount }}, { isolationLevel: 'Serializable' })
        return NextResponse.json(result, { status: 201 })} 
        catch (e) {
            const map = {
                EVENT_NOT_FOUND: [404, 'Мероприятие не найдено'],
                EXTERNAL_ONLY: [400, 'Регистрация проходит на внешней платформе'],
                DEADLINE: [409, 'Регистрация закрыта по дедлайну'],
                FULL: [409, 'Квота заполнена']
            }
            const [status, message] = map[e.message] || [500, 'Не удалось создать регистрацию']
            return NextResponse.json({ message }, { status })
        }
    }
