"use client";
import { useEffect, useRef, useState } from "react";

type User = {
    id: string;
    email: string;
    name: string;
};

export function useSession() {

    const [user, setUser] = useState<User | null>(null);
    const initialized = useRef(false);        // React Strict Mode’un development ortamında bile component hatalarını yakalamak için useEffect’i bilinçli olarak iki kez çalıştırması nedeniyle tekrar eden API çağrısını engellemek için.

    useEffect(() => {
        const init = async () => {
            const res = await fetch("/api/session", {
                credentials: "include",
            });

            if (!res.ok) {
                setUser(null);
                return;
            }

            const data = await res.json();
            setUser(data.user); // Kullanıcı bilgisini kaydet
        };

        // İlk açılıştaki kontrol (Strict mode korumalı)
        if (!initialized.current) {
            initialized.current = true;
            init();
        }

        // Başka bir sayfadan (Login gibi) tetiklendiğinde 
        // sayfayı yenilemeden veriyi çekmesini sağlıyoruz
        const handleUpdate = () => {
            init();
        };
        window.addEventListener("session-updated", handleUpdate);

        return () => {
            window.removeEventListener("session-updated", handleUpdate);
        };
    }, []); 

    return { user, setUser };
}