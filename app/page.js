import Link from 'next/link'

export default function Home() {
  return (
    <section className="py-10">
      <div className="card p-8">
        <h1 className="text-2xl font-bold mb-3">Мероприятия Чемпионатного движения</h1>
        <p className="text-brand-steel mb-6">
          Регистрация на события деловой и профориентационной программ.
        </p>
        <Link href="/events" className="btn btn-primary">Перейти к расписанию</Link>
      </div>
    </section>
  )
}
