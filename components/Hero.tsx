"use client";
import React from "react";
import Link from "next/link";
import { LuPlaneTakeoff } from "react-icons/lu";

const Hero = () => {
    return (
        <section className="relative flex flex-1 items-center justify-center text-center px-4 min-h-[70vh]">

            <div className="absolute inset-0 z-0">
                <img
                    src="/images/airplane.jpg"
                    className="w-full h-full object-cover"
                    alt="airplane banner"
                />
                <div className="absolute inset-0 bg-black/50" />
            </div>

            <div className="relative z-10 text-white">
                <div className="flex justify-center items-center gap-3">
                    <h2 className="text-3xl font-bold mb-4">
                        Uçuşunu Kolayca Planla
                    </h2>
                    <LuPlaneTakeoff className="text-3xl" />
                </div>

                <p className="text-gray-200 mb-6 max-w-md mx-auto">
                    En uygun uçak biletlerini bul, karşılaştır ve seyahatine hemen başla.
                </p>

                <div className="flex gap-4 justify-center">
                    <Link
                        href="/flights"
                        className="hover:bg-white hover:text-black border border-white px-6 py-3 rounded w-72 transition"
                    >
                        Hemen Başla
                    </Link>
                </div>
            </div>

            {/* relative: Sınırları çizer.
                absolute: Sınır tanımaz, içeride özgürce uçuşur. En yakınındaki relative 
                olan ilk kutuyu arar. O kutuyu bulduğu an, kendini o kutunun duvarlarına 
                sabitler. */}

        </section>
    );
};

export default Hero;