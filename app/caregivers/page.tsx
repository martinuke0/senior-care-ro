import { createClient } from '@/lib/supabase'

export default async function CaregiversPage() {
  // Placeholder – in real app fetch from Supabase
  const caregivers = [
    { id: 1, name: 'Maria Ionescu', city: 'București', rate: 40, experience: '5 ani', skills: 'Îngrijire zilnică, medicamente' },
    { id: 2, name: 'Elena Pop', city: 'Cluj-Napoca', rate: 35, experience: '3 ani', skills: 'Companie, cumpărături' },
    { id: 3, name: 'Ana Dumitrescu', city: 'București', rate: 45, experience: '8 ani', skills: 'Asistență medicală de bază' },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">Îngrijitori disponibili</h1>
      <p className="mt-2 text-gray-600">Selectează orașul și tipul de ajutor de care ai nevoie.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {caregivers.map((c) => (
          <div key={c.id} className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="font-semibold text-lg">{c.name}</div>
            <div className="mt-1 text-sm text-gray-500">{c.city} · {c.experience}</div>
            <div className="mt-3 text-sm">{c.skills}</div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-medium">{c.rate} RON/oră</span>
              <button className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white">
                Contactează
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
