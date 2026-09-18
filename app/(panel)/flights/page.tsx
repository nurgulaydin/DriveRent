"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import FlightCard from "@/components/FlightCard"

export default function FlightsPage() {

  // uçuş listesi state
  const [flights, setFlights] = useState<any[]>([])

  const [currentPage, setCurrentPage] = useState(1)
  const flightsPerPage = 6

  const router = useRouter()

  // filtre state'i
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    airline: "",
    date: "",
    minPrice: "",
    maxPrice: "",
  })


  // API'den uçuşları çekme fonksiyonu
  const fetchFlights = async () => {

    const params = new URLSearchParams()    // URL query string oluşturmak için. 

    // dolu olan filtreleri URL'e ekliyoruz
    Object.entries(filters).forEach(([key, value]) => {      // /api/flights?from=IST&to=JFK&minPrice=1000
      if (value) params.append(key, value)
    })

    // API request
    const res = await fetch(`/api/flights?${params.toString()}`)
    const data = await res.json()

    if (res.status === 401 && data.error === "AUTH_EXPIRED") {
      alert(data.message)
      setTimeout(() => { router.replace("/auth/login") }, 1000)
      return
    }

    if (!res.ok) {
      console.error(data)
      return
    }

    // state'e yaz
    setFlights(data)
    setCurrentPage(1)
  }

  // sayfa açılınca ilk veri çekimi
  useEffect(() => {
    fetchFlights()
  }, [])

  const indexOfLastFlight = currentPage * flightsPerPage   // Son uçuş index
  const indexOfFirstFlight = indexOfLastFlight - flightsPerPage  // ilk uçuş index

  const currentFlights = flights.slice(    // O anki sayfa verisi
    indexOfFirstFlight,
    indexOfLastFlight
  )

  const totalPages = Math.ceil(     // Toplam sayfa
    flights.length / flightsPerPage
  )

  return (
    <div className="p-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3 space-y-4">
        <div className="flex items-center gap-3">

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 bg-white p-4 border rounded-xl flex-1">

            <input
              placeholder="From (IST)"
              className="border p-2 rounded"
              value={filters.from}
              onChange={(e) =>
                setFilters({ ...filters, from: e.target.value })
              }
            />

            <input
              placeholder="To (JFK)"
              className="border p-2 rounded"
              value={filters.to}
              onChange={(e) =>
                setFilters({ ...filters, to: e.target.value })
              }
            />

            <input
              placeholder="Airline"
              className="border p-2 rounded"
              value={filters.airline}
              onChange={(e) =>
                setFilters({ ...filters, airline: e.target.value })
              }
            />

            <input
              type="date"
              className="border p-2 rounded"
              value={filters.date}
              onChange={(e) =>
                setFilters({ ...filters, date: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Min ₺"
              className="border p-2 rounded"
              value={filters.minPrice}
              onChange={(e) =>
                setFilters({ ...filters, minPrice: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Max ₺"
              className="border p-2 rounded"
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters({ ...filters, maxPrice: e.target.value })
              }
            />
          </div>

          <button
            onClick={fetchFlights}
            className="bg-sky-600 text-white px-6 py-3 rounded-xl whitespace-nowrap hover:bg-sky-800"
          >
            Ara
          </button>

        </div>

        <div className="flex flex-col gap-2">
          {currentFlights.map((flight) => (
            <FlightCard key={flight.id} flight={flight} />
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-4">

          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="px-2 border rounded disabled:opacity-50 h-8"
          >
            ←
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}              // state değişince (useState()), component yeniden render olur ama api tekrar çağırılmaz.
              className={`px-3 h-8 rounded ${currentPage === index + 1    // dinamik değer olduğu için backtick kullanılıyor.
                ? "bg-sky-600 text-white"                             // backtick:  `base-class ${condition ? "active-class" : "inactive-class"}`
                : "border"
                }`} >
              {index + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="px-2  border rounded disabled:opacity-50 h-8"
          >
            →
          </button>
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className=" top-4 space-y-4">

          <div className="bg-sky-600 text-white p-5 rounded-xl shadow-lg h-54">
            <h2 className="text-lg font-bold">Fırsatları Kaçırma</h2>

            <p className="text-m mt-4 leading-relaxed">
              En ucuz uçuşlar çok hızlı tükeniyor.
              Şimdi arama yap ve en iyi fiyatları yakalama şansını kaçırma
            </p>
          </div>

          <img
            src="/images/travel.jpg"
            className="rounded-xl w-full h-64 object-cover"
            alt="travel"
          />

          <img
            src="/images/airplaneSky.jpg"
            className="rounded-xl w-full h-64 object-cover"
            alt="airplane sky"
          />

          <img
            src="/images/airportAirplane.jpg"
            className="rounded-xl w-full h-64 object-cover"
            alt="airport airplane"
          />

        </div>
      </div>

      {/* grid-cols-1: Izgara yapısının varsayılan olarak tek bir sütundan oluşacağını belirtir.
          lg:grid-cols-4: Büyük ekranlarda ana ızgara yapısının 4 sütuna ayrılacağını ifade eder.
          lg:col-span-1: Büyük ekranlarda ilgili alt elementin bu 4 sütunluk alandan yalnızca 
          1 sütun yer kaplayacağını belirtir.
          lg:col-span-3: Büyük ekranlarda ilgili alt elementin yan yana 3 sütun genişliğinde 
          yer kaplayacağını ifade eder. */}

    </div>

  )
}