"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CarFront, Clock3, CreditCard, CalendarCheck, CalendarDays } from "lucide-react";
import PopularVehicles from "./PopularVehicles";

const Hero = () => {

    const router = useRouter();
    const [pickupDate, setPickupDate] = useState("");
    const [returnDate, setReturnDate] = useState("");
    const [dateError, setDateError] = useState("");

    const handleSearch = () => {
        setDateError("");

        // İki tarih de boşsa filtresiz araç listesine git.
        if (!pickupDate && !returnDate) {
            router.push("/vehicles");
            return;
        }

        // Tarihler birlikte girilmeli.
        if (!pickupDate || !returnDate) {
            setDateError("Lütfen alış ve teslim tarihlerini birlikte seçin.");
            return;
        }

        // Teslim tarihi alış tarihinden sonra olmalı.
        if (pickupDate >= returnDate) {
            setDateError("Teslim tarihi alış tarihinden sonra olmalıdır.");
            return;
        }

        const params = new URLSearchParams({
            startDate: pickupDate,
            endDate: returnDate,
        });
        router.push(`/vehicles?${params.toString()}`);
    }


    return (
        <main className="w-full">

            {/* ================= HERO ================= */}
            <section className="relative min-h-160 overflow-visible ">

                {/* ARKA PLAN GÖRSELİ */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('/images/hero-car.jpg')",
                    }}
                />
                {/* Görselin üzerindeki karartma */}
                <div className="absolute inset-0 bg-black/65" />

                {/* HERO İÇERİK */}
                <div className="relative z-10 flex items-center min-h-80 max-w-6xl w-full mx-auto px-6 ">

                    <div className="max-w-xl text-left text-white">

                        <h1 className="text-3xl font-bold leading-tight md:text-4xl">
                            Hayalinizdeki Aracı
                            <br />
                            Hemen Kiralayın
                        </h1>

                        <p className="mt-4 max-w-md text-base text-white/90 md:text-lg">
                            Güvenli, hızlı ve kolay araç kiralama deneyimi.
                        </p>

                    </div>

                </div>

                {/* ================= TARİH KUTUSU ================= */}
                <div className="relative z-10 max-w-287 md:mt-20 w-full mx-auto px-4 justify-center">

                    <div className="rounded-2xl bg-white p-5 shadow-2xl md:p-7">

                        <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-[1fr_1fr_auto]">

                            {/* ALIŞ TARİHİ */}
                            <div>
                                <label
                                    htmlFor="pickupDate"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Alış Tarihi
                                </label>

                                <div className="relative">
                                    <input
                                        id="pickupDate"
                                        type="date"
                                        value={pickupDate}
                                        min={new Date().toLocaleDateString("en-CA")}
                                        onChange={(e) => {
                                            setPickupDate(e.target.value);
                                            setDateError("");
                                        }}
                                        className="h-14 w-full rounded-lg border border-slate-200 bg-white px-4 pr-12 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />

                                    <CalendarDays
                                        size={18}
                                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                                    />
                                </div>
                            </div>


                            {/* TESLİM TARİHİ */}
                            <div>
                                <label
                                    htmlFor="returnDate"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Teslim Tarihi
                                </label>

                                <div className="relative">
                                    <input
                                        id="returnDate"
                                        type="date"
                                        value={returnDate}
                                        min={pickupDate || new Date().toLocaleDateString("en-CA")}
                                        onChange={(e) => {
                                            setReturnDate(e.target.value);
                                            setDateError("");
                                        }}
                                        className="h-14 w-full rounded-lg border border-slate-200 bg-white px-4 pr-12 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />

                                    <CalendarDays
                                        size={18}
                                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                                    />
                                </div>
                            </div>


                            {/* ARAÇLARI GÖR */}
                            <button
                                type="button"
                                onClick={handleSearch}
                                className="flex h-14 items-center justify-center gap-2 rounded-lg bg-[#0875b9] px-8 font-semibold text-white transition 
                                hover:bg-[#06649f]"
                            >
                                Araçları Gör
                            </button>

                        </div>

                        {dateError && (
                            <p role="alert" className="mt-3 text-sm text-red-600">
                                {dateError}
                            </p>
                        )}

                    </div>

                </div>

            </section>

            {/* ================= ÖZELLİKLER ================= */}
            <section className="bg-white pt-8 pb-8">
                <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-100 lg:px-6 md:grid-cols-4 md:divide-x md:divide-y-0">

                    <div className="flex items-center gap-5 px-5 py-6 md:justify-center">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0875b9]">
                            <CarFront size={18} />
                        </div>

                        <div>
                            <h3 className="font-semibold text-slate-800">
                                Geniş Araç Filosu
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                                Her ihtiyaca uygun araçlar
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-5 px-5 py-6 md:justify-center">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0875b9]">
                            <Clock3 size={18} />
                        </div>

                        <div>
                            <h3 className="font-semibold text-slate-800">
                                7/24 Destek
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                                Her zaman yanınızda
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-5 px-5 py-6 md:justify-center">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0875b9]">
                            <CreditCard size={18} />
                        </div>

                        <div>
                            <h3 className="font-semibold text-slate-800">
                                Güvenli Ödeme
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                                %100 güvenli altyapı
                            </p>
                        </div>
                    </div>


                    <div className="flex items-center gap-5 px-5 py-6 md:justify-center">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0875b9]">
                            <CalendarCheck size={18} />
                        </div>

                        <div>
                            <h3 className="font-semibold text-slate-800">
                                Kolay Rezervasyon
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                                Hızlı ve pratik
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= POPÜLER ARAÇLAR ================= */}
            <PopularVehicles />
        </main>
    );
};

export default Hero;