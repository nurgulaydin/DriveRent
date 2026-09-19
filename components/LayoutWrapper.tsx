"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSession } from "@/hooks/useSession";
import { usePathname } from "next/navigation";
import NavbarAuth from "@/components/NavbarAuth";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {

  const { user, setUser } = useSession();
  const pathname = usePathname();

  if (pathname?.startsWith("/auth")) {     // Eğer url /auth ile başlıyorsa Navbar ve Footer'ı render etme, NavbarAuth'ı render et.
    return (
      <div className="min-h-screen bg-gray-220">
        <NavbarAuth />
        {children}
      </div>
    );
  }

  return (                                 // Default düzenin (Ana sayfa ve diğer yerler için)
    <>
      <Navbar user={user} setUser={setUser} />
      {children}
      <Footer />
    </>
  );
}


// İstemci tarafında çalışacak, Navbar ve Footer'ı sarmallayacak yeni bir Client Component.
// <>...</> Birden fazla elementi tek bir root altında gruplar. 