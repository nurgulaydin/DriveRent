"use client";
import Link from "next/link";
import { LuPlaneTakeoff } from "react-icons/lu";

// Kullanıcı tipi
type User = {    //Bir kullanıcı objesi mutlaka şu alanlara sahip olacak.
    id: string;
    email: string;
    name: string;
};

// Navbar props tipi, component’e gelen prop tipidir.
type NavbarProps = {
    user?: User | null;         // ?, user gelmeyebilir.
};

const Navbar = ({ user = null }: NavbarProps) => {  // user gelmezse, default değer null olur.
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
            <div className="flex gap-4 items-center">
                {!user ? (
                    <>
                        {/* User yoksa */}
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
                    </>
                ) : (
                    // User varsa
                    <div className="px-3 py-1 rounded border">
                        Hoşgeldin, {user.name}
                    </div>
                )}
            </div>
        </nav>
    )
}

export default Navbar