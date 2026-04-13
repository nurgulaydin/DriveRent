"use client";
import React from 'react'
import Link from "next/link";
import { LuPlaneTakeoff } from "react-icons/lu";

const Navbar = () => {
    return (
        <nav className="flex justify-between items-center p-4 border-b">
            <div className="flex gap-2">
                <LuPlaneTakeoff className='text-2xl' />
                <Link
                    className="text-xl font-bold"
                    href="/"
                >
                    SKYVO-AI
                </Link>
            </div>
            <div className="flex gap-4">
                <Link
                    href="/auth/login"
                    className="hover:text-gray-600 px-4 py-2">
                    Giriş Yap
                </Link>
                <div className="h-10 w-px bg-gray-600" />
                <Link
                    href="/auth/register"
                    className="hover:text-gray-600 px-4 py-2 "
                >
                    Kayıt Ol
                </Link>
            </div>
        </nav>
    )
}

export default Navbar