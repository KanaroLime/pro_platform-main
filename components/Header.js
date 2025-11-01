import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-brand-gray">
      <div className="container-p h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg tracking-tight">
          Профессионалы
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/events" className="hover:underline">Мероприятия</Link>
          <a href="https://pro.firpo.ru/meropriyatiya/" target="_blank" rel="noreferrer" className="text-brand-steel hover:underline">
            Официальный раздел
          </a>
        </nav>
      </div>
    </header>
  )
}
