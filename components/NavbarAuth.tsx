"use client";
import { useRouter } from "next/navigation";
import { LuPlaneTakeoff } from "react-icons/lu";
import Link from "next/link";

const NavbarAuth = () => {
    const router = useRouter();
    return (
        <nav className="h-22 bg-white shadow-xl flex items-center justify-between p-4 border-b">
            <div className="flex gap-2" >
                <LuPlaneTakeoff className="text-2xl" />
                <Link
                    className="text-xl font-bold"
                    href="/"
                >
                    SKYVO-AI
                </Link>
            </div>
            <div className="flex items-center gap-4">
                <Link
                    href="/"
                    className="hover:text-gray-600 px-4 py-2 "
                >
                    Ana Sayfa
                </Link>
                <div className="h-10 w-px bg-gray-600" />
                <Link
                    href="#"
                    className="hover:text-gray-600 px-4 py-2 "
                >
                    Hakkımızda
                </Link>
                <div className="h-10 w-px bg-gray-600" />
                <Link
                    href="#"
                    className="hover:text-gray-600 px-4 py-2 "
                >
                    İletişim
                </Link>
            </div>
        </nav>
    )
}

export default NavbarAuth