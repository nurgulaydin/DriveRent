"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const INACTIVE_TIME = 15 * 60 * 1000;  // 15 dk

const IdleTimer = () => {
  const router = useRouter();

  const lastActivityRef = useRef(Date.now());                // useRef, sayfa yenilense bile değeri saklar. 
  const intervalRef = useRef<NodeJS.Timeout | null>(null);   // setInterval referansı, sonradan temizlemek için gerekiyor.

  useEffect(() => {                                          // kullanıcı panele girince başlar.
    let isActive = true;

    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];
    const updateActivity = () => { lastActivityRef.current = Date.now(); };     // useRef obje döndürür. Değeri current içinde tutar.

    const logout = async () => {
      await fetch("/api/logout", {
        method: "POST",
        credentials: "include",         //Cookie'leri de isteğe dahil eder. cookie'si request ile gider.
      });
      router.replace("/auth/login");    // replace, geri tuşuyla geri dönmeyi engeller.
    };

    const init = async () => {
      const res = await fetch("/api/session", {
        credentials: "include",
      });

      if (!res.ok || !isActive) return;

      events.forEach((e) => window.addEventListener(e, updateActivity));   // addEventListener (olay dinleyici), Kullanıcı events'lerden herhangi birini yaparsa updateActivit'yi tetikler.

      intervalRef.current = setInterval(() => {   // Belirli aralıklarla sürekli çalışan timer. Zamanlayıcı
        if (Date.now() - lastActivityRef.current > INACTIVE_TIME) {
          logout();
        }
      }, 10000);                                  // Her 10 saniyede bir kontrol yap.
    };

    init(); 

    return () => {                                                           // Temizlik cleanup fonksiyonu.  Panel dışına çıkınca çalışır. Örn: /login.
      isActive = false;

      events.forEach((e) => window.removeEventListener(e, updateActivity));  // removeEventListener, events'leri kaldır. Yani artık bu olayları dinleme.

      if (intervalRef.current) { clearInterval(intervalRef.current);  }      // timer'ı temizle.
    };

  }, []); 

  return null;      
}

export default IdleTimer