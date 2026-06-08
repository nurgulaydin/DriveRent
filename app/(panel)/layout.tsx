"use client";
import React, { useEffect, useState, useRef } from "react";
import IdleTimer from "@/components/IdleTimer";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {useSession} from "@/hooks/useSession";


export default function PanelLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    
    const { user, setUser } = useSession();

    return (
        <>
            <IdleTimer user={user} setUser={setUser} />
            <div className="min-h-screen flex flex-col">
                <Navbar user={user} setUser={setUser} />
                <main className="flex-1 flex">{children}</main>
                <Footer />
            </div>
        </>
    );
}