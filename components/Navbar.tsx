"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CarFront, UserRound, ChevronDown } from "lucide-react";

// Kullanıcı tipi
type User = {    //Bir kullanıcı objesi mutlaka şu alanlara sahip olacak.
    id: string;
    email: string;
    name: string;
};

// Navbar props tipi, component’e gelen prop tipidir.
type NavbarProps = {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
};

const Navbar = ({ user, setUser }: NavbarProps) => {

    // Menü açık mı kapalı mı
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();

    // Çıkış işlemi
    const handleLogout = async () => {
        const res = await fetch("/api/logout", {
            method: "POST",
            credentials: "include",
        });
        const data = await res.json();

        if (res.ok) {
            setUser(null);
            setIsOpen(false);
            window.dispatchEvent(new Event("session-updated"));
            alert("Oturumunuz başarıyla sonlandırıldı...");
            router.replace("/");
        }
        else if (res.status === 401 && data.error === "AUTH_EXPIRED") {
            alert(data.message)
            setTimeout(() => { router.replace("/auth/login") }, 2000)
        }
        else {
            alert(data.message);
        }
    };

    // Hesap silme işlemi
    const handleDeleteAccount = async () => {
        const confirmed = window.confirm(
            "Hesabınızı kalıcı olarak silmek istediğinizden emin misiniz?"
        );
        if (!confirmed) return;

        const res = await fetch("/api/account", {
            method: "DELETE",
            credentials: "include",    // sayesinde tarayıcıdaki aktif oturum çerezi sunucuya gider
        });
        const data = await res.json();

        if (res.ok) {
            setUser(null);
            setIsOpen(false);
            window.dispatchEvent(new Event("session-updated"));
            alert("Hesabınız başarıyla silindi...");
            router.replace("/");
        }
        else if (res.status === 401 && data.error === "AUTH_EXPIRED") {
            alert(data.message)
            setTimeout(() => { router.replace("/auth/login") }, 2000)
        }
        else {
            alert(data.message);
        }
    };

    return (
        <nav className="bg-[#081A2B] text-white h-20 ">

            <div className="max-w-6xl mx-auto h-full flex items-center">

                {/* SOL - LOGO */}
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


                {/* ORTA - MENÜ */}
                <div className="flex flex-1 items-center justify-center gap-5 md:gap-15 ">

                    <Link
                        href="/vehicles"
                        className="text-sm font-medium text-white/80 hover:text-white transition ml-2"
                    >
                        Araçlar
                    </Link>

                    <Link
                        href="#"
                        className="text-sm font-medium text-white/80 hover:text-white transition"
                    >
                        Hakkımızda
                    </Link>

                    <Link
                        href="#"
                        className="text-sm font-medium text-white/80 hover:text-white transition"
                    >
                        İletişim
                    </Link>

                </div>


                {/* SAĞ */}
                <div className="ml-auto flex items-center gap-5 mr-2">

                    {/* KULLANICI */}
                    <div className="relative">

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="flex items-center gap-2 text-white/90 hover:text-white transition"
                            aria-label="Kullanıcı menüsü"
                        >
                            {
                                user && (
                                    <span className="text-sm font-medium">
                                        {user.name}
                                    </span>
                                )
                            }

                            <UserRound size={19} />

                            <ChevronDown
                                size={15}
                                className={`transition-transform ${isOpen ? "rotate-180" : ""
                                    }`}
                            />

                        </button>


                        {/* KULLANICI MENÜSÜ */}
                        {isOpen && (
                            <div className="absolute right-0 top-full mt-4 w-52 bg-white text-gray-800 rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">

                                {!user ? (
                                    <>
                                        <Link
                                            href="/auth/login"
                                            onClick={() => setIsOpen(false)}
                                            className="block px-4 py-3 hover:bg-gray-100 transition"
                                        >
                                            Giriş Yap
                                        </Link>

                                        <Link
                                            href="/auth/register"
                                            onClick={() => setIsOpen(false)}
                                            className="block px-4 py-3 hover:bg-gray-100 transition"
                                        >
                                            Kayıt Ol
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <div className="px-4 py-3 border-b">
                                            <p className="text-sm font-semibold">
                                                Hoşgeldin, {user.name}
                                            </p>

                                            <p className="text-xs text-gray-500 mt-1">
                                                {user.email}
                                            </p>
                                        </div>

                                        <button
                                            onClick={handleLogout}
                                            className="block w-full text-left px-4 py-3 hover:bg-gray-100 transition"
                                        >
                                            Çıkış Yap
                                        </button>

                                        <button
                                            onClick={handleDeleteAccount}
                                            className="block w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition"
                                        >
                                            Hesabı Sil
                                        </button>
                                    </>
                                )}

                            </div>
                        )}

                    </div>

                </div>

            </div>

        </nav>
    )
}

export default Navbar