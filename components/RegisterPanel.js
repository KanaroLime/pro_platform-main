'use client'
import { useState } from 'react'

export default function RegisterPanel({ event }) {
  const [slot, setSlot] = useState(event.timeslots[0] || '')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [registered, setRegistered] = useState(event.registered)

  const now = new Date()
  const deadline = event.registrationEnd ? new Date(event.registrationEnd) : null
  const isDeadlinePassed = deadline ? now > deadline : false
  const capacityLeft = Math.max(0, event.capacity - registered)
  const isFull = event.capacity > 0 && capacityLeft === 0
  const disabled = isDeadlinePassed || isFull

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (disabled) return
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventId: event.id,
        slot,
        fullName, email, phone
      })
    })
    const data = await res.json()
    if (!res.ok) { alert(data.message || 'Ошибка при регистрации'); return }
    setRegistered(data.registered) // сервер вернёт текущее число подтверждённых регистраций
    setFullName(''); setEmail(''); setPhone('')
    alert('Заявка отправлена.')
  }

  return (
    <div id="register" className="card p-5 mt-6">
      <h3 className="text-lg font-semibold mb-4">Регистрация</h3>
      <div className="text-sm text-brand-steel mb-3">
        {event.capacity > 0 ? <>Мест: {event.capacity} • Свободно: <b className={capacityLeft===0 ? 'text-red-600' : ''}>{capacityLeft}</b></> : 'Регистрация может происходить на внешней платформе'}
        {deadline && <span> • Дедлайн: {deadline.toLocaleString('ru-RU')}</span>}
      </div>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-3">
        {event.timeslots?.length > 0 && (
          <select value={slot} onChange={e=>setSlot(e.target.value)}>
            {event.timeslots.map(ts => (
              <option key={ts} value={ts}>
                {new Date(ts).toLocaleString('ru-RU', { day:'2-digit', month:'long', hour:'2-digit', minute:'2-digit' })}
              </option>
            ))}
          </select>
        )}
        <input required placeholder="ФИО" value={fullName} onChange={e=>setFullName(e.target.value)} />
        <input required type="email" placeholder="E‑mail" value={email} onChange={e=>setEmail(e.target.value)} />
        <input required placeholder="Телефон" value={phone} onChange={e=>setPhone(e.target.value)} />
        <div className="md:col-span-2 flex gap-2">
          <button className="btn btn-primary" disabled={disabled}>Отправить заявку</button>
          {isDeadlinePassed && <span className="text-sm text-red-600 self-center">Регистрация закрыта по дедлайну</span>}
          {isFull && <span className="text-sm text-red-600 self-center">Квота заполнена</span>}
        </div>
      </form>
    </div>
  )
}
