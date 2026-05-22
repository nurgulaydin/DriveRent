"use client";
import React, { useEffect, useState, } from "react";
import IdleTimer from "@/components/IdleTimer";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// User tipi
type User = {
    id: string;
    email: string;
    name: string;
};

export default function PanelLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [user, setUser] = useState<User | null>(null);

    // İlk açılışta session kontrolü
    useEffect(() => {
        const init = async () => {
            const res = await fetch(
                "/api/session",
                {
                    credentials: "include",
                }
            );
            if (!res.ok) return;

            const data = await res.json();
            setUser(data.user);                // User state'e kaydet
        };

        init();

    }, []);

    return (
        <>
            <IdleTimer user={user} setUser={setUser} />
            <div className="min-h-screen flex flex-col">
                <Navbar user={user} />
                <main className="flex-1 flex">{children}</main>
                <Footer />
            </div>
        </>
    );
}