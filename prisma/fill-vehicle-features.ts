
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const features = [
    "Klima",
    "Bluetooth",
    "Navigasyon",
    "Geri Görüş Kamerası",
    "Hız Sabitleyici",
    "Park Sensörü",
    "Apple CarPlay",
    "Android Auto",
    "Anahtarsız Çalıştırma",
    "Elektrikli Camlar",
    "Sunroof",
    "Deri Koltuk",
];

async function main() {
    for (const name of features) {
        // Aynı özellik daha önce eklenmişse tekrar oluşturma.
        await prisma.vehicleFeature.upsert({
            where: { name },
            update: {},
            create: { name },
        });
    }

    console.log("Araç özellikleri başarıyla oluşturuldu.");

    // Mevcut araçları ve ID'lerini listele.
    const vehicles = await prisma.vehicle.findMany({
        select: {
            id: true,
            brand: { select: { name: true } },
            model: { select: { name: true } },
            year: true,
        },
        orderBy: { id: "asc" },
    });

    console.table(
        vehicles.map((vehicle) => ({
            id: vehicle.id,
            vehicle: `${vehicle.brand.name} ${vehicle.model.name}`,
            year: vehicle.year,
        }))
    );
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
