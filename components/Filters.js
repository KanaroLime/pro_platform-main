'use client'
export default function Filters({ query, setQuery, type, setType, format, setFormat, ovz, setOvz }) {
  const types = ['все','деловая','профориентационная']
  const formats = ['все','Мастер-класс','Круглый стол','Экскурсия','Деловая встреча','Воркшоп','Интерактивно-экскурсионная программа','Демонстрации и активности','Семинар']

  return (
    <div className="card p-4 mb-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Поиск по названию/адресу…" />
        <select value={type} onChange={e=>setType(e.target.value)}>
          {types.map(t => <option key={t} value={t}>{t[0].toUpperCase()+t.slice(1)}</option>)}
        </select>
        <select value={format} onChange={e=>setFormat(e.target.value)}>
          {formats.map(f => <option key={f} value={f}>{f}</option>)}
        </select>
        <select value={ovz} onChange={e=>setOvz(e.target.value)}>
          <option value="все">ОВЗ — все</option>
          <option value="да">Только доступные</option>
          <option value="нет">Только без ОВЗ</option>
        </select>
      </div>
    </div>
  )
}
