"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSession } from "@/hooks/useSession";
import { usePathname } from "next/navigation";
export default function LayoutWrapper({ children }: { children: React.ReactNode }) {

  const { user, setUser } = useSession();
  const pathname = usePathname();

  if (pathname?.startsWith("/auth")) {     // Eğer url /auth ile başlıyorsa Navbar ve Footer'ı render etme, direkt sayfayı bas
    return <>{children}</>;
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