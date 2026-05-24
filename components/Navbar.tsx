"use client";
import Link from "next/link";
import { LuPlaneTakeoff } from "react-icons/lu";
import { useState } from "react";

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

    // Menü açık mı kapalı mı
    const [isOpen, setIsOpen] = useState(false);

    // Çıkış işlemi
    const handleLogout = () => {
        console.log("Çıkış yapıldı");
        // Buraya logout api gelecek
        // localStorage temizleme vs.
    };

    // Hesap silme işlemi
    const handleDeleteAccount = () => {
        console.log("Hesap silindi");
        // Buraya delete account api gelecek
    };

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
                    <>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="px-3 py-1 rounded border hover:text-gray-600 transition"
                        >
                            Hoşgeldin, {user.name}
                        </button>
                        {isOpen && (
                            <div className="absolute top-13 right-4 w-44 bg-black border rounded shadow-lg p-2 flex flex-col z-50">

                                <button
                                    onClick={handleLogout}
                                    className="text-left px-3 py-2 rounded hover:text-gray-600"
                                >
                                    Çıkış Yap
                                </button>

                                <button
                                    onClick={handleDeleteAccount}
                                    className="text-left px-3 py-2 rounded hover:text-gray-600 text-red-800"
                                >
                                    Hesabı Sil
                                </button>

                            </div>
                        )}
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar