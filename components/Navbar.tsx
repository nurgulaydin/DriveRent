"use client";
import Link from "next/link";
import { LuPlaneTakeoff } from "react-icons/lu";
import { useState } from "react";
import { useRouter } from "next/navigation";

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
        <nav className="flex justify-between items-center p-4 border-b h-22 shadow-xl">
            <div className="flex gap-2">
                <LuPlaneTakeoff className="text-2xl" />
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
                        <div className="relative inline-block">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="px-3 py-1 bg-gray-200 rounded border hover:text-gray-600 transition"
                            >
                                Hoşgeldin, {user.name}
                            </button>
                            {isOpen && (
                                <>
                                    <div className="absolute top-full mt-1 min-w-full bg-gray-200 border rounded shadow-lg p-2 flex flex-col z-50">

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
                                </>
                            )}
                        </div>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar