export default function Footer() {
  return (
    <footer className="mt-10 border-t border-brand-gray bg-white">
      <div className="container-p py-6 text-sm text-brand-steel">
        © {new Date().getFullYear()} Профессионалы
      </div>
    </footer>
  )
}
