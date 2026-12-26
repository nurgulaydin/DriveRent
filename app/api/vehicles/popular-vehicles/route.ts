import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {

    try {

        const vehicles = await prisma.vehicle.findMany({
            where: {
                isAvailable: true,
            },
            orderBy: {
                reservationCount: "desc",
            },
            include: {
                brand: true,
                model: true,
                category: true,
                transmission: true,
                fuelType: true,

                // Araca ait görselleri getir.
                images: {
                    orderBy: {
                        id: "asc",
                    },
                    take: 1, // Popüler araç kartında yalnızca ilk görsel yeterli.
                },
            },
            take: 4,
        });

        const formattedVehicles = vehicles.map((vehicle) => ({
            ...vehicle,
            dailyPrice: vehicle.dailyPrice.toString(),
        }));

        return NextResponse.json(formattedVehicles);
    }
    catch (error) {
        console.error("Vehicles API error:", error);

        return NextResponse.json(
            { error: "Araçlar alınırken bir hata oluştu." },
            { status: 500 }
        );
    }

}