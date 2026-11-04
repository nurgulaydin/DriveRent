import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = [
  "Crossover",
  "Hatchback",
  "Minivan",
  "SUV",
  "Sedan"
];

const transmissions = ["Otomatik", "Manuel"];

const fuelTypes = ["Benzin", "Dizel", "Hibrit", "Elektrik", "LPG"];

const brands = [
  {
    "name": "Renault",
    "models": [
      "Clio",
      "Megane"
    ]
  },
  {
    "name": "Fiat",
    "models": [
      "Egea"
    ]
  },
  {
    "name": "Volkswagen",
    "models": [
      "Golf",
      "Passat"
    ]
  },
  {
    "name": "Toyota",
    "models": [
      "Corolla"
    ]
  },
  {
    "name": "Peugeot",
    "models": [
      "308",
      "3008"
    ]
  },
  {
    "name": "Ford",
    "models": [
      "Focus"
    ]
  },
  {
    "name": "Hyundai",
    "models": [
      "i20",
      "Tucson"
    ]
  },
  {
    "name": "Opel",
    "models": [
      "Corsa"
    ]
  },
  {
    "name": "Citroen",
    "models": [
      "C4"
    ]
  },
  {
    "name": "BMW",
    "models": [
      "320i"
    ]
  },
  {
    "name": "Mercedes-Benz",
    "models": [
      "C200",
      "Vito"
    ]
  },
  {
    "name": "Audi",
    "models": [
      "A3"
    ]
  },
  {
    "name": "Skoda",
    "models": [
      "Superb"
    ]
  },
  {
    "name": "Nissan",
    "models": [
      "Qashqai"
    ]
  },
  {
    "name": "Kia",
    "models": [
      "Sportage"
    ]
  }
];

const vehicles = [
  {
    "brand": "Renault",
    "model": "Clio",
    "year": 2024,
    "category": "Hatchback",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 5,
    "luggage": 3,
    "dailyPrice": 1200,
    "image": "/images/cars/renault-clio.jpg",
    "description": "Şehir içi kullanım için ekonomik ve konforlu.",
    "reservationCount": 48,
    "isAvailable": true
  },
  {
    "brand": "Fiat",
    "model": "Egea",
    "year": 2024,
    "category": "Sedan",
    "transmission": "Manuel",
    "fuelType": "Dizel",
    "seats": 5,
    "doors": 4,
    "luggage": 4,
    "dailyPrice": 1100,
    "image": "/images/cars/fiat-egea.jpg",
    "description": "Geniş iç hacmi ve ekonomik yakıt tüketimi.",
    "reservationCount": 43,
    "isAvailable": true
  },
  {
    "brand": "Volkswagen",
    "model": "Golf",
    "year": 2023,
    "category": "Hatchback",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 5,
    "luggage": 3,
    "dailyPrice": 1800,
    "image": "/images/cars/volkswagen-golf.jpg",
    "description": "Konfor ve performansı bir arada sunan hatchback.",
    "reservationCount": 41,
    "isAvailable": true
  },
  {
    "brand": "Toyota",
    "model": "Corolla",
    "year": 2024,
    "category": "Sedan",
    "transmission": "Otomatik",
    "fuelType": "Hibrit",
    "seats": 5,
    "doors": 4,
    "luggage": 4,
    "dailyPrice": 1900,
    "image": "/images/cars/toyota-corolla.jpg",
    "description": "Yakıt tasarrufu ve konforuyla öne çıkan sedan.",
    "reservationCount": 39,
    "isAvailable": true
  },
  {
    "brand": "Renault",
    "model": "Megane",
    "year": 2023,
    "category": "Sedan",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 4,
    "luggage": 4,
    "dailyPrice": 1750,
    "image": "/images/cars/renault-megane.jpg",
    "description": "Konforlu ve modern sedan deneyimi.",
    "reservationCount": 36,
    "isAvailable": true
  },
  {
    "brand": "Peugeot",
    "model": "308",
    "year": 2024,
    "category": "Hatchback",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 5,
    "luggage": 3,
    "dailyPrice": 1850,
    "image": "/images/cars/peugeot-308.jpg",
    "description": "Modern tasarım ve gelişmiş sürüş teknolojileri.",
    "reservationCount": 34,
    "isAvailable": true
  },
  {
    "brand": "Ford",
    "model": "Focus",
    "year": 2023,
    "category": "Sedan",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 4,
    "luggage": 4,
    "dailyPrice": 1700,
    "image": "/images/cars/ford-focus.jpg",
    "description": "Güvenli ve konforlu sürüş deneyimi.",
    "reservationCount": 31,
    "isAvailable": true
  },
  {
    "brand": "Hyundai",
    "model": "i20",
    "year": 2024,
    "category": "Hatchback",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 5,
    "luggage": 2,
    "dailyPrice": 1250,
    "image": "/images/cars/hyundai-i20.jpg",
    "description": "Kompakt ve şehir kullanımı için ideal.",
    "reservationCount": 29,
    "isAvailable": true
  },
  {
    "brand": "Opel",
    "model": "Corsa",
    "year": 2024,
    "category": "Hatchback",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 5,
    "luggage": 2,
    "dailyPrice": 1300,
    "image": "/images/cars/opel-corsa.jpg",
    "description": "Şehir içinde pratik ve ekonomik kullanım.",
    "reservationCount": 27,
    "isAvailable": true
  },
  {
    "brand": "Citroen",
    "model": "C4",
    "year": 2023,
    "category": "Crossover",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 5,
    "luggage": 3,
    "dailyPrice": 1600,
    "image": "/images/cars/citroen-c4.jpg",
    "description": "Konforlu ve modern bir sürüş deneyimi.",
    "reservationCount": 25,
    "isAvailable": true
  },
  {
    "brand": "BMW",
    "model": "320i",
    "year": 2024,
    "category": "Sedan",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 4,
    "luggage": 4,
    "dailyPrice": 3500,
    "image": "/images/cars/bmw-320i.jpg",
    "description": "Premium sürüş deneyimi ve yüksek performans.",
    "reservationCount": 24,
    "isAvailable": true
  },
  {
    "brand": "Mercedes-Benz",
    "model": "C200",
    "year": 2024,
    "category": "Sedan",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 4,
    "luggage": 4,
    "dailyPrice": 3800,
    "image": "/images/cars/mercedes-c200.jpg",
    "description": "Üst düzey konfor ve premium tasarım.",
    "reservationCount": 22,
    "isAvailable": true
  },
  {
    "brand": "Audi",
    "model": "A3",
    "year": 2023,
    "category": "Sedan",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 4,
    "luggage": 3,
    "dailyPrice": 3200,
    "image": "/images/cars/audi-a3.jpg",
    "description": "Şık tasarım ve premium sürüş deneyimi.",
    "reservationCount": 20,
    "isAvailable": true
  },
  {
    "brand": "Volkswagen",
    "model": "Passat",
    "year": 2023,
    "category": "Sedan",
    "transmission": "Otomatik",
    "fuelType": "Dizel",
    "seats": 5,
    "doors": 4,
    "luggage": 5,
    "dailyPrice": 2800,
    "image": "/images/cars/volkswagen-passat.jpg",
    "description": "Uzun yol ve aile kullanımı için geniş sedan.",
    "reservationCount": 18,
    "isAvailable": true
  },
  {
    "brand": "Skoda",
    "model": "Superb",
    "year": 2024,
    "category": "Sedan",
    "transmission": "Otomatik",
    "fuelType": "Dizel",
    "seats": 5,
    "doors": 4,
    "luggage": 5,
    "dailyPrice": 2900,
    "image": "/images/cars/skoda-superb.jpg",
    "description": "Geniş iç hacim ve yüksek konfor.",
    "reservationCount": 17,
    "isAvailable": true
  },
  {
    "brand": "Nissan",
    "model": "Qashqai",
    "year": 2024,
    "category": "SUV",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 5,
    "luggage": 4,
    "dailyPrice": 2500,
    "image": "/images/cars/nissan-qashqai.jpg",
    "description": "Şehir ve uzun yol için ideal SUV.",
    "reservationCount": 16,
    "isAvailable": true
  },
  {
    "brand": "Peugeot",
    "model": "3008",
    "year": 2024,
    "category": "SUV",
    "transmission": "Otomatik",
    "fuelType": "Benzin",
    "seats": 5,
    "doors": 5,
    "luggage": 4,
    "dailyPrice": 2700,
    "image": "/images/cars/peugeot-3008.jpg",
    "description": "Geniş ve konforlu SUV deneyimi.",
    "reservationCount": 15,
    "isAvailable": true
  },
  {
    "brand": "Hyundai",
    "model": "Tucson",
    "year": 2024,
    "category": "SUV",
    "transmission": "Otomatik",
    "fuelType": "Hibrit",
    "seats": 5,
    "doors": 5,
    "luggage": 4,
    "dailyPrice": 2800,
    "image": "/images/cars/hyundai-tucson.jpg",
    "description": "Modern tasarım ve güçlü SUV deneyimi.",
    "reservationCount": 13,
    "isAvailable": true
  },
  {
    "brand": "Kia",
    "model": "Sportage",
    "year": 2024,
    "category": "SUV",
    "transmission": "Otomatik",
    "fuelType": "Hibrit",
    "seats": 5,
    "doors": 5,
    "luggage": 4,
    "dailyPrice": 2750,
    "image": "/images/cars/kia-sportage.jpg",
    "description": "Konforlu ve teknolojik SUV.",
    "reservationCount": 11,
    "isAvailable": true
  },
  {
    "brand": "Mercedes-Benz",
    "model": "Vito",
    "year": 2023,
    "category": "Minivan",
    "transmission": "Otomatik",
    "fuelType": "Dizel",
    "seats": 8,
    "doors": 4,
    "luggage": 6,
    "dailyPrice": 4000,
    "image": "/images/cars/mercedes-vito.jpg",
    "description": "Kalabalık gruplar ve aileler için geniş araç.",
    "reservationCount": 9,
    "isAvailable": true
  }
];

async function main() {
  // Önce sözlük tablolarını oluştur; upsert tekrar çalıştırıldığında kayıtları çoğaltmaz.
  for (const name of categories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  for (const name of transmissions) {
    await prisma.transmission.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  for (const name of fuelTypes) {
    await prisma.fuelType.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  // Marka ve modelleri oluştur.
  for (const item of brands) {
    const brand = await prisma.brand.upsert({
      where: { name: item.name },
      update: {},
      create: { name: item.name },
    });

    for (const modelName of item.models) {
      await prisma.vehicleModel.upsert({
        where: {
          brandId_name: {
            brandId: brand.id,
            name: modelName,
          },
        },
        update: {},
        create: {
          name: modelName,
          brandId: brand.id,
        },
      });
    }
  }

  // DİKKAT: Bu bölüm mevcut rezervasyon ve araç kayıtlarını siler.
  // Eski seed dosyan da aynı davranıştaydı. Gerçek verilerin varsa bu iki satırı kaldır.
  await prisma.reservation.deleteMany();
  await prisma.vehicle.deleteMany();

  // Metin değerlerini ilgili tablolardaki ID'lere dönüştürerek araçları ekle.
  for (const item of vehicles) {
    const brand = await prisma.brand.findUniqueOrThrow({
      where: { name: item.brand },
    });

    const model = await prisma.vehicleModel.findUniqueOrThrow({
      where: {
        brandId_name: {
          brandId: brand.id,
          name: item.model,
        },
      },
    });

    const category = await prisma.category.findUniqueOrThrow({
      where: { name: item.category },
    });

    const transmission = await prisma.transmission.findUniqueOrThrow({
      where: { name: item.transmission },
    });

    const fuelType = await prisma.fuelType.findUniqueOrThrow({
      where: { name: item.fuelType },
    });

    await prisma.vehicle.create({
      data: {
        brandId: brand.id,
        modelId: model.id,
        categoryId: category.id,
        transmissionId: transmission.id,
        fuelTypeId: fuelType.id,
        year: item.year,
        seats: item.seats,
        doors: item.doors,
        luggage: item.luggage,
        dailyPrice: item.dailyPrice,
        image: item.image,
        description: item.description,
        reservationCount: item.reservationCount,
        isAvailable: item.isAvailable,
      },
    });
  }

  console.log(`Seed tamamlandı: ${vehicles.length} araç eklendi.`);
}

main()
  .catch((error) => {
    console.error("Seed işlemi başarısız:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
