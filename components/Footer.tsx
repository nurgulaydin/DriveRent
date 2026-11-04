"use client";
import React from 'react'
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="border-t p-4 text-center border-slate-200 bg-white">
            <div className='flex justify-center items-center gap-2 text-slate-500 text-sm'>
                <p> © 2026 DriveRent. Tüm hakları saklıdır.</p>
            </div>
        </footer>
    )
}

export default Footer