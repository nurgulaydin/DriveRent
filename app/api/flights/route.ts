import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {    // req: Request, get metodunda URL içindeki istek bilgilerini içerir. /api/flights?from=IST&to=ESB

    const { searchParams } = new URL(req.url);    // URL içindeki istek parametrelerini okumamızı sağlar.

    const from = searchParams.get("from") || undefined // kalkış filtresi, undefined yazılırsa bu filtre uygulanmaz.
    const to = searchParams.get("to") || undefined // varış filtresi
    const airline = searchParams.get("airline") || undefined // havayolu filtresi
    const date = searchParams.get("date") || undefined // tarih filtresi
    const minPrice = searchParams.get("minPrice") // minimum fiyat
    const maxPrice = searchParams.get("maxPrice") // maksimum fiyat

    const flights = await prisma.flight.findMany({
        where: {

            // kalkış havaalanı filtreleme
            // ... sayesinde sadece dolu olan filtreler where objesine ekleniyor. Bu yöntem, çok sayıda if yazmaktan kurtarır.
            // ... o objeyi where içine açıp yerleştirir
            
            ...(from && {
                departureAirport: {
                    equals: from.toUpperCase(),  // equals, eşit.
                },
            }),

            // varış havaalanı filtreleme
            ...(to && {
                arrivalAirport: {
                    equals: to.toUpperCase(),
                },
            }),

            // havayolu filtreleme
            ...(airline && {
                airline: {
                    contains: airline,  // contains, içerir.
                },
            }),

            // tarih filtreleme (o gün içindeki uçuşlar)
            ...(date && {
                departureTime: {
                    gte: new Date(date), // gün başlangıcı  //gte: başlangıç.
                    lt: new Date(new Date(date).getTime() + 24 * 60 * 60 * 1000), // gün sonu. lt: bitiş.
                },   // Seçilen günün 00:00’ından başlayıp ertesi gün 00:00’a kadar olan uçuşları getirir.
            }),

            // fiyat aralığı filtreleme
            ...((minPrice || maxPrice) && {
                price: {
                    gte: minPrice ? Number(minPrice) : undefined, // minimum fiyat
                    lte: maxPrice ? Number(maxPrice) : undefined, // maksimum fiyat
                },
            }),
        },

        // en erken uçuşlar üstte gelsin
        orderBy: {
            departureTime: "asc",
        },
    })

    return NextResponse.json(flights)

}