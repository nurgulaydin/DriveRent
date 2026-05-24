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

    useEffect(() => {       // İlk açılışta session kontrolü
        if (initialized.current) return;
        initialized.current = true;

        const init = async () => {
            const res = await fetch("/api/session", {
                credentials: "include",
            });

            if (!res.ok) return;

            const data = await res.json();
            setUser(data.user);                  // User bilgisini state'e kaydet.
        };

        init();
    }, []);

    return { user, setUser };
}