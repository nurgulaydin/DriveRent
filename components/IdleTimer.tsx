"use client";
import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

// User tipi
type User = {
  id: string;
  name: string;
  email: string;
};

// Props tipi
type IdleTimerProps = {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;   // state güncelleme propu olduğu için, React’in verdiği tanımlama bu şekilde (React state güncelleme fonksiyonu).
};

const INACTIVE_TIME = 15 * 60 * 1000;  // 15 dk

const IdleTimer = ({ user, setUser }: IdleTimerProps) => {
  const router = useRouter();

  const lastActivityRef = useRef(Date.now());                // useRef, sayfa yenilense (render) bile değeri saklar. 
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);   // ReturnType<typeof setInterval>, setInterval fonksiyonunun döndürdüğü tip neyse onu kullan. setInterval referansı, sonradan temizlemek için gerekiyor.

  useEffect(() => {                                          // kullanıcı panele girince başlar.

    if (!user) return;

    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];
    const updateActivity = () => { lastActivityRef.current = Date.now(); };     // useRef obje döndürür. Değeri current içinde tutar.

    const logout = async () => {
      try {
        const res = await fetch("/api/logout", {
          method: "POST",
          credentials: "include",               // Cookie'leri de isteğe dahil eder. cookie'si request ile gider.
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
          console.error("API Hatası:", data);

        }

        // API hata verse bile kullanıcının arayüzdeki oturumunu kapatıp yönlendiriyoruz (Güvenlik için)
        setUser(null);                         // User state temizle
        router.replace("/auth/login");         // replace, geri tuşuyla geri dönmeyi engeller.

      } catch (error) {
        console.error("Çıkış yapılırken hata oluştu:", error);

        // Güvenlik için: İnternet kopsa veya API çökse bile arayüzü kapatıyoruz
        setUser(null);
        router.replace("/auth/login");
      }
    };

    // olay dinleyici
    events.forEach((e) => window.addEventListener(e, updateActivity));   // addEventListener (olay dinleyici), Kullanıcı events'lerden herhangi birini yaparsa updateActivit'yi tetikler.

    intervalRef.current = setInterval(() => {                // Belirli aralıklarla çalışan timer. Zamanlayıcı.
      if (Date.now() - lastActivityRef.current > INACTIVE_TIME) {
        logout();
      }
    }, 10000);                                              // Her 10 saniyede bir kontrol yap.

    return () => {                                                           // Temizlik cleanup fonksiyonu.  Panel dışına çıkınca çalışır. Örn: /login.

      events.forEach((e) => window.removeEventListener(e, updateActivity));  // removeEventListener, events'leri kaldır. Yani artık bu olayları dinleme.
      if (intervalRef.current) { clearInterval(intervalRef.current); }      // timer'ı temizle.
    };

  }, [user]);  // [] ile bu component çağrıldığında useEffect 1 kez çalışır. User değişimine göre tekrar tetiklenir.

  return null;
}

export default IdleTimer