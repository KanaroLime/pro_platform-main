'use client'
import { useMemo, useState, useEffect } from 'react'
import EventCard from '../../components/EventCard'
import Filters from '../../components/Filters'

export default function EventsPage() {
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [query, setQuery] = useState('')
    const [type, setType] = useState('все')
    const [format, setFormat] = useState('все')
    const [ovz, setOvz] = useState('все')

    useEffect(() => {
        const url = new URL('/api/events', window.location.origin)
        url.searchParams.set('query', query)
        url.searchParams.set('type', type)
        url.searchParams.set('format', format)
        url.searchParams.set('ovz', ovz)
        fetch(url).then(r => r.json()).then(setItems).finally(()=>setLoading(false))
    }, [query, type, format, ovz])
    const events = useMemo(() => items, [items])
    return (
    <section className="py-2">
        <h1 className="text-2xl font-bold mb-4">Мероприятия</h1>
        <Filters { ... {query,setQuery,type,setType,format,setFormat,ovz,setOvz}} />
        {loading ? <div className="text-brand-steel">Загрузка…</div> : (
            <>
            {events.length === 0 && <div className="text-brand-steel">Ничего не найдено.
                </div>}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {events.map(ev => <EventCard key={ev.id} event={ev} />)}
                    </div>
                    </>
                )}
                </section>
                )
            }