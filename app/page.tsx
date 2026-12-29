import Link from 'next/link'
import { Search, Shield, Clock } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="text-xl font-semibold">Senior Care RO</div>
          <nav className="flex gap-6 text-sm">
            <Link href="/caregivers" className="hover:underline">Îngrijitori</Link>
            <Link href="/how-it-works" className="hover:underline">Cum funcționează</Link>
            <Link href="/login" className="rounded-md bg-blue-600 px-4 py-2 text-white">Intră</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Îngrijire de încredere pentru părinții tăi
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Găsește și rezervă îngrijitori verificați în București, Cluj și alte orașe. Simplu, transparent, fără agenții scumpe.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/caregivers" className="rounded-md bg-blue-600 px-6 py-3 text-white font-medium">
              Caută îngrijitori
            </Link>
            <Link href="/become-caregiver" className="rounded-md border px-6 py-3 font-medium">
              Sunt îngrijitor
            </Link>
          </div>
        </section>

        <section className="border-t bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <Shield className="mx-auto h-10 w-10 text-blue-600" />
              <h3 className="mt-4 font-semibold">Verificați</h3>
              <p className="mt-2 text-sm text-gray-600">Identitate și experiență confirmate înainte să apară pe platformă.</p>
            </div>
            <div className="text-center">
              <Search className="mx-auto h-10 w-10 text-blue-600" />
              <h3 className="mt-4 font-semibold">Căutare ușoară</h3>
              <p className="mt-2 text-sm text-gray-600">Filtrează după oraș, disponibilitate și tip de îngrijire.</p>
            </div>
            <div className="text-center">
              <Clock className="mx-auto h-10 w-10 text-blue-600" />
              <h3 className="mt-4 font-semibold">Rezervare rapidă</h3>
              <p className="mt-2 text-sm text-gray-600">Trimite cerere, vorbește direct, rezervă ore.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
