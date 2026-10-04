"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CarFront } from "lucide-react";

const NavbarAuth = () => {
    return (
        <nav className=" bg-[#081A2B] text-white h-20">

            <div className="max-w-6xl mx-auto h-full flex items-center">
                {/* Logo */}
                <div className="flex items-center shrink-0 ml-2">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-xl font-bold"
                    >
                        <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                            <CarFront size={20} />
                        </div>

                        <span>DriveRent</span>
                    </Link>
                </div>

                {/* Menü */}
                <div className="flex items-center gap-5 ml-auto ">

                    <Link
                        href="/"
                        className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition"
                    >
                        Ana Sayfa
                    </Link>

                    <Link
                        href="#"
                        className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition"
                    >
                        Hakkımızda
                    </Link>

                    <Link
                        href="#"
                        className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition"
                    >
                        İletişim
                    </Link>

                </div>

            </div>

        </nav>
    )
}

export default NavbarAuth