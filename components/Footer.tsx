"use client";
import React from 'react'
import Link from "next/link";
import { LuPlaneTakeoff } from "react-icons/lu";
const Footer = () => {
    return (
        <footer className="border-t p-4 text-center shadow-[0_-20px_25px_-5px_rgba(0,0,0,0.15)]">
            <div className='flex justify-center items-center gap-2'>
                <p className='text-gray-600'>
                    © {new Date().getFullYear()}
                </p>
                <LuPlaneTakeoff className='mb-1' />
                <p className='text-gray-600'>
                    Skyvo-AI. Tüm hakları saklıdır
                </p>
            </div>


            <div className="flex justify-center gap-4 mt-2 text-sm">
                <Link
                    href="#"
                    className="hover:text-gray-600"
                >
                    Gizlilik
                </Link>
                <div className="h-5 w-px bg-gray-600" />
                <Link
                    href="#"
                    className="hover:text-gray-600"
                >
                    Kullanım Şartları
                </Link>
                <div className="h-5 w-px bg-gray-600" />
                <Link
                    href="#"
                    className="hover:text-gray-600"
                >
                    Hakkımızda
                </Link>
                <div className="h-5 w-px bg-gray-600" />
                <Link
                    href="#"
                    className="hover:text-gray-600"
                >
                    İletişim
                </Link>
            </div>
        </footer>
    )
}

export default Footer