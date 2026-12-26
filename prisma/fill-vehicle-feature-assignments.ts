
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Her araç için örnek donanım özellikleri.
const vehicleFeatures: Record<number, string[]> = {
    21: ["Klima", "Bluetooth", "Elektrikli Camlar", "Park Sensörü"],
    22: ["Klima", "Bluetooth", "Elektrikli Camlar"],
    23: ["Klima", "Bluetooth", "Navigasyon", "Hız Sabitleyici", "Apple CarPlay"],
    24: ["Klima", "Bluetooth", "Navigasyon", "Geri Görüş Kamerası", "Hız Sabitleyici"],
    25: ["Klima", "Bluetooth", "Navigasyon", "Park Sensörü", "Hız Sabitleyici"],
    26: ["Klima", "Bluetooth", "Apple CarPlay", "Android Auto", "Geri Görüş Kamerası"],
    27: ["Klima", "Bluetooth", "Hız Sabitleyici", "Park Sensörü"],
    28: ["Klima", "Bluetooth", "Elektrikli Camlar"],
    29: ["Klima", "Bluetooth", "Park Sensörü"],
    30: ["Klima", "Bluetooth", "Navigasyon", "Geri Görüş Kamerası"],
    31: ["Klima", "Bluetooth", "Navigasyon", "Geri Görüş Kamerası", "Deri Koltuk", "Hız Sabitleyici"],
    32: ["Klima", "Bluetooth", "Navigasyon", "Geri Görüş Kamerası", "Deri Koltuk", "Park Sensörü"],
    33: ["Klima", "Bluetooth", "Navigasyon", "Apple CarPlay", "Android Auto"],
    34: ["Klima", "Bluetooth", "Navigasyon", "Hız Sabitleyici", "Geri Görüş Kamerası"],
    35: ["Klima", "Bluetooth", "Navigasyon", "Deri Koltuk", "Hız Sabitleyici"],
    36: ["Klima", "Bluetooth", "Navigasyon", "Geri Görüş Kamerası", "Park Sensörü"],
    37: ["Klima", "Bluetooth", "Navigasyon", "Geri Görüş Kamerası", "Apple CarPlay", "Android Auto"],
    38: ["Klima", "Bluetooth", "Navigasyon", "Geri Görüş Kamerası", "Hız Sabitleyici"],
    39: ["Klima", "Bluetooth", "Navigasyon", "Park Sensörü", "Geri Görüş Kamerası"],
    40: ["Klima", "Bluetooth", "Park Sensörü", "Hız Sabitleyici"],
};

async function main() {
    // Özellik kataloğundaki bütün kayıtları getir.
    const features = await prisma.vehicleFeature.findMany();

    // Özellik isimlerini ID'leriyle eşleştir.
    const featureMap = new Map(
        features.map((feature) => [feature.name, feature.id])
    );

    // Atama yapılacak araçların gerçekten mevcut olduğunu kontrol et.
    const vehicleIds = Object.keys(vehicleFeatures).map(Number);

    const vehicles = await prisma.vehicle.findMany({
        where: {
            id: { in: vehicleIds },
        },
        select: {
            id: true,
        },
    });

    const existingVehicleIds = new Set(vehicles.map((vehicle) => vehicle.id));

    // Her araç için özellik atamalarını oluştur.
    for (const [vehicleIdText, featureNames] of Object.entries(vehicleFeatures)) {
        const vehicleId = Number(vehicleIdText);

        if (!existingVehicleIds.has(vehicleId)) {
            throw new Error(`${vehicleId} ID'li araç bulunamadı.`);
        }

        for (const featureName of featureNames) {
            const featureId = featureMap.get(featureName);

            if (!featureId) {
                throw new Error(`"${featureName}" özelliği bulunamadı.`);
            }

            // Aynı araç-özellik ilişkisi varsa tekrar oluşturma.
            await prisma.vehicleFeatureAssignment.upsert({
                where: {
                    vehicleId_featureId: {
                        vehicleId,
                        featureId,
                    },
                },
                update: {},
                create: {
                    vehicleId,
                    featureId,
                },
            });
        }
    }

    console.log("Araç özellik atamaları tamamlandı.");

    // Oluşan ilişkileri kontrol etmek için sayıyı göster.
    const assignmentCount =
        await prisma.vehicleFeatureAssignment.count();

    console.log("Toplam özellik ataması:", assignmentCount);
}

main()
    .catch((error) => {
        console.error("İşlem sırasında hata oluştu:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
