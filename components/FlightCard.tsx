import { useRouter } from "next/navigation";

type Flight = {
    id: string
    flightNumber: string
    airline: string
    departureAirport: string
    arrivalAirport: string
    departureTime: string | Date
    arrivalTime: string | Date
    price: number | string
    totalSeats: number
    availableSeats: number
}

type Props = { 
    flight: Flight
}

// tarihi okunabilir saate çeviriyoruz
const formatTime = (date: string | Date) =>
    new Date(date).toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit",
    })

const formatDate = (date: string | Date) =>
    new Date(date).toLocaleDateString("tr-TR");


const FlightCard = ({ flight }: Props) => {

    const router = useRouter();

    return (
        <div className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex flex-col lg:flex-row justify-between gap-6">

                <div className="text-left w-50">
                    <h3 className="font-semibold text-lg">{flight.airline}</h3>
                    <p className="text-sm text-gray-500">{flight.flightNumber}</p>
                    <h1>{formatDate(flight.departureTime)}</h1>
                </div>

                <div className="flex-1 flex justify-between items-center">
                    <div className="text-center">
                        <p className="text-2xl font-bold">
                            {formatTime(flight.departureTime)}
                        </p>
                        <p className="text-gray-500 text-sm">
                            {flight.departureAirport}
                        </p>
                    </div>

                    <div className="text-sky-500">✈</div>

                    <div className="text-center">
                        <p className="text-2xl font-bold">
                            {formatTime(flight.arrivalTime)}
                        </p>
                        <p className="text-gray-500 text-sm">
                            {flight.arrivalAirport}
                        </p>
                    </div>
                </div>

                <div className="text-right lg:w-50">
                    <p className={`text-sm font-medium ${flight.availableSeats < 10
                        ? "text-red-500"
                        : "text-green-600"
                        }`}>
                        {flight.availableSeats} / {flight.totalSeats} koltuk
                    </p>

                    <p className="text-2xl font-bold text-sky-600">
                        ₺{Number(flight.price).toLocaleString("tr-TR")}
                    </p>

                    <button className="mt-2 bg-sky-600 text-white px-4 py-2 rounded-xl hover:bg-sky-800"
                        onClick={() => router.push(`/flights/${flight.id}`)}>
                        Bilet Al
                    </button>
                </div>

            </div>
        </div>
    )
}

export default FlightCard