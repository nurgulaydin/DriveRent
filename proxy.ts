import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// JWT token'ın süresini güvenli bir şekilde kontrol eden fonksiyon
function isTokenExpired(token: string): boolean {
    try {
        // JWT yapısı: Header.Payload.Signature şeklindedir. 2. parça olan Payload'u alıyoruz.
        const base64Url = token.split('.')[1];
        if (!base64Url) return true;
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

        // Edge Runtime ile %100 uyumlu (Buffer gerektirmeyen) metin çözme işlemi
        const jsonString = atob(base64);
        const jsonPayload = JSON.parse(jsonString);
        // Eğer token içinde exp (bitiş süresi) yoksa süresi geçmiş say
        if (!jsonPayload.exp) return true;

        const currentTime = Math.floor(Date.now() / 1000); // Saniye cinsinden şu anki zaman
        return jsonPayload.exp < currentTime; // Süre geçmişse true döner

    } catch (error) {
        return true; // Token bozuk veya geçersizse de süresi geçmiş kabul et
    }
}

export function proxy(request: NextRequest) {

    // Cookieden tokenı oku
    const token = request.cookies.get("token")?.value;
    const { pathname } = request.nextUrl;

    // 1. DURUM: Token var ama süresi dolmuş! 
    // Kullanıcı giriş yapmıştı ama süresi bittiği için login sayfasına fırlatıyoruz ve eski tokenı temizliyoruz.
    if (token && isTokenExpired(token)) {

        /*  // Eğer istek bir API rotasına yapılıyorsa (Form kaydetme vb.)
          if (pathname.startsWith("/api/")) {
              const response = NextResponse.json(
                  { error: "AUTH_EXPIRED", message: "Oturum süreniz doldu, lütfen tekrar giriş yapın." },
                  { status: 401 }
              );
              // Tarayıcıdaki süresi biten çerezi siliyoruz
              response.cookies.delete("token");
              return response;
          }
        */
       
        // Eğer istek normal bir sayfa geçişiyse (Düz URL yönlendirmesi)
        const response = NextResponse.redirect(new URL("/auth/login", request.url));
        response.cookies.delete("token");
        return response;
    }

    // 2. ve 3. DURUM: Token yoksa (misafir) veya var ve geçerliyse geçişe izin ver
    return NextResponse.next();
}

// matcher (Eşleştirici) kodun en başında, her şeyden önce çalışır. Sadece korumak istediğiniz URL kalıplarını buraya yazın. 
export const config = {
    matcher: [
        // Şu anki 'flights' sayfanız ve ileride ekleyeceğiniz tüm yeni panel sayfaları için örn:"/biletler/:path*"
        "/flights/:path*",
        "/api/:path*",        // API rotaları da proxy süzgecine dahil edildi
    ],
};


/*
 * NEXT.JS MIDDLEWARE (proxy.ts) DOSYASI
 * 
 * ÖNCELİK SIRASI: Next.js mimarisinde en yüksek önceliğe sahiptir. İstek henüz sayfalara (page.tsx) veya API'ye ulaşmadan önce 
 * ilk olarak bu katmanda karşılanır ve havada işlenir.
 * 
 * GÖREVİ: Kullanıcının panel sayfalarına erişimini denetleyen merkezi bir güvenlik kapısıdır.
 * 
 * ÇALIŞMA MANTIĞI: 
 *  1. Kullanıcı bir sayfaya tıklar -> Next.js önce en alttaki "matcher" listesine bakar.
 *  2. Eğer URL listede varsa (Örn: /flights), bu dosyadaki kod tetiklenir.
 *  3. Tarayıcı çerezlerinde (cookie) 1 saatlik tokenın süresi dolmamışsa geçişe izin verilir.
 *  4. Token süresi dolmuşsa, sayfa yüklenmeden kullanıcı anında "/auth/login"e fırlatılır.
 */