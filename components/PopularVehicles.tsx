"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Vehicle = {
    id: number;
    year: number;
    seats: number;
    doors: number;
    luggage: number;
    dailyPrice: string;
    image: string;
    description: string | null;
    reservationCount: number;
    isAvailable: boolean;
    brand: { name: string };
    model: { name: string };
    category: { name: string };
    transmission: { name: string };
    fuelType: { name: string };
};

const PopularVehicles = () => {

    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const getVehicles = async () => {
            try {
                const res = await fetch("/api/vehicles/popular-vehicles");

                const data = await res.json();

                if (res.status === 401 && data.error === "AUTH_EXPIRED") {
                    alert(data.message)
                    setTimeout(() => { router.replace("/auth/login") }, 1000)
                    return
                }
                if (!res.ok) {
                    throw new Error("Araçlar alınamadı.");
                }

                setVehicles(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        getVehicles();
    }, []);

    if (loading) {
        return (
            <section className="bg-white py-10">
                <div className="mx-auto max-w-296 px-6 md:px-8">
                    <h2 className="text-2xl font-bold text-slate-800">
                        Popüler Araçlarımız
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Araçlar yükleniyor...
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-white py-10">
            <div className="mx-auto max-w-296 px-6 md:px-8">

                {/* BAŞLIK */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Popüler Araçlarımız
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            En çok tercih edilen araçlarımız.
                        </p>
                    </div>

                    <Link
                        href="/vehicles"
                        className="text-sm font-semibold text-[#0875b9] hover:text-[#06649f]"
                    >
                        Tümünü Gör →
                    </Link>
                </div>


                {/* ARAÇ KARTLARI */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    {vehicles.map((vehicle) => (
                        <div
                            key={vehicle.id}
                            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >

                            {/* RESİM */}
                            <div className="h-44 overflow-hidden bg-slate-100">
                                <img
                                    src={`/images/cars/${vehicle.image}`}
                                    alt={`${vehicle.brand.name} ${vehicle.model.name}`}
                                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                                />
                            </div>

                            {/* BİLGİ */}
                            <div className="p-4">

                                <h3 className="font-bold text-slate-800">
                                    {vehicle.brand.name} {vehicle.model.name}
                                </h3>

                                <p className="mt-1 text-xs text-slate-500">
                                    {vehicle.year} • {vehicle.transmission.name} •{" "}
                                    {vehicle.fuelType.name}
                                </p>

                                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">

                                    <div>
                                        <span className="text-lg font-bold text-[#0875b9]">
                                            {Number(vehicle.dailyPrice).toLocaleString(
                                                "tr-TR"
                                            )}

                                            ₺
                                        </span>

                                        <span className="ml-1 text-xs text-slate-500">
                                            / gün
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => router.push(`/vehicles/${vehicle.id}`)}
                                        className="rounded-lg bg-[#0875b9] px-4 py-2 text-xs font-semibold text-white hover:bg-[#06649f]"
                                    >
                                        İncele
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>

            </div>

        </section>
    )
}

export default PopularVehicles