"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation"

type User = {
    id: string;
    email: string;
    name: string;
};

export function useSession() {

    const [user, setUser] = useState<User | null>(null);
    const initialized = useRef(false);        // React Strict Mode’un development ortamında bile component hatalarını yakalamak için useEffect’i bilinçli olarak iki kez çalıştırması nedeniyle tekrar eden API çağrısını engellemek için.
    const router = useRouter()

    useEffect(() => {
        const init = async () => {
            const res = await fetch("/api/session", {
                credentials: "include",
            });

            const data = await res.json();

            if (res.status === 401 && data.error === "AUTH_EXPIRED") {
                alert(data.message)
                setTimeout(() => {
                    setUser(null);
                    router.replace("/auth/login")
                }, 2000)
                return
            }
            if (!res.ok) {
                setUser(null);
                return;
            }

            setUser(data.user); // Kullanıcı bilgisini kaydet
        };

        // İlk açılıştaki kontrol (Strict mode korumalı)
        if (!initialized.current) {
            initialized.current = true;
            init();
        }

        // Başka bir sayfadan (Login gibi) tetiklendiğinde, sayfayı yenilemeden veriyi çekmesini sağlıyoruz
        const handleUpdate = () => {
            init();
        };
        window.addEventListener("session-updated", handleUpdate);   // "session-updated", olayı gelince handleUpdate çalışır.

        return () => {
            window.removeEventListener("session-updated", handleUpdate);
        };
    }, []);

    return { user, setUser };
}