"use client";
import React from 'react'
import Link from "next/link";
import { LuPlaneTakeoff } from "react-icons/lu";

const Hero = () => {
    return (
        <section className="flex flex-1 items-center justify-center text-center px-4">
            <div>
                <div className='flex'>
                    <h2 className="text-3xl font-bold mb-4 mr-4">
                        Uçuşunu Kolayca Planla
                    </h2>
                    <LuPlaneTakeoff className='text-3xl' />
                </div>
                <p className="text-gray-600 mb-6">
                    En uygun uçak biletlerini bul, karşılaştır ve hemen satın al.
                </p>
                <div className="flex gap-4 justify-center">
                    <Link
                        href="/auth/register"
                        className="hover:text-gray-600 border px-6 py-3 rounded"
                    >
                        Hemen Başla
                    </Link>
                    <Link
                        href="/auth/login"
                        className="hover:text-gray-600 border px-6 py-3 rounded"
                    >
                        Giriş Yap
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default Hero