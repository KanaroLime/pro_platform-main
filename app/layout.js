import './globals.css'
import { Roboto } from 'next/font/google'
import Header from '../components/Header'
import Footer from '../components/Footer'

const roboto = Roboto({
  subsets: ['latin', 'cyrillic'],
  weight: ['300','400','500','700','900'],
  variable: '--font-roboto'
})

export const metadata = {
  title: 'Платформа мероприятий | Профессионалы',
  description: 'Регистрация и расписание деловой и профориентационной программ'
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={roboto.variable}>
      <body>
        <Header />
        <main className="container-p py-6">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
