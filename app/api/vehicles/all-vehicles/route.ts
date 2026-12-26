import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
    try {
        const params = request.nextUrl.searchParams;

        const startDate = params.get("startDate");
        const endDate = params.get("endDate");
        const categoryIds = params.getAll("categoryId");
        const transmissionIds = params.getAll("transmissionId");
        const fuelTypeIds = params.getAll("fuelTypeId");
        const minPrice = params.get("minPrice");
        const maxPrice = params.get("maxPrice");
        const sort = params.get("sort") ?? "price-asc";

        // Tarihlerin birlikte ve geçerli gelmesini kontrol et.
        const hasStart = Boolean(startDate);
        const hasEnd = Boolean(endDate);

        if (hasStart !== hasEnd) {
            return NextResponse.json(
                { message: "Alış ve teslim tarihlerini birlikte girin." },
                { status: 400 }
            );
        }

        let start: Date | undefined;
        let end: Date | undefined;
        if (startDate && endDate) {
            const isValidDate = (value: string) =>
                /^\d{4}-\d{2}-\d{2}$/.test(value) &&
                !Number.isNaN(Date.parse(`${value}T00:00:00.000Z`)) &&
                new Date(`${value}T00:00:00.000Z`)
                    .toISOString()
                    .startsWith(value);

            if (
                !isValidDate(startDate) ||
                !isValidDate(endDate) ||
                startDate >= endDate
            ) {
                return NextResponse.json(
                    { message: "Tarih aralığı geçersiz." },
                    { status: 400 }
                );
            }

            start = new Date(`${startDate}T00:00:00.000Z`);
            end = new Date(`${endDate}T00:00:00.000Z`);
        }

        // Kategori, vites ve yakıt filtreleri.
        const where: Prisma.VehicleWhereInput = { isAvailable: true, };    // WhereInput, prismanın sunduğu filtreleme tipi.

        // Seçilen ID'leri kontrol eden yardımcı fonksiyon.
        const parseIds = (values: string[]): number[] | null => {
            const ids = values.map(Number);                            // map() dizinin her elemanını dolaşır ve Number fonksiyonuyla sayıya dönüştürür.

            if (ids.some((id) => !Number.isInteger(id) || id <= 0)) {  // some() dizideki elemanlardan en az birinin verilen koşulu sağlayıp sağlamadığını kontrol eder.
                return null;
            }

            return ids;
        };

        // Kategori filtreleri
        const categoryIdList = parseIds(categoryIds);

        if (categoryIdList === null) {
            return NextResponse.json(
                { message: "Geçersiz araç tipi." },
                { status: 400 }
            );
        }
        if (categoryIdList.length > 0) {
            where.categoryId = { in: categoryIdList };
        }


        // Vites filtreleri
        const transmissionIdList = parseIds(transmissionIds);

        if (transmissionIdList === null) {
            return NextResponse.json(
                { message: "Geçersiz vites türü." },
                { status: 400 }
            );
        }
        if (transmissionIdList.length > 0) {
            where.transmissionId = { in: transmissionIdList };
        }


        // Yakıt filtreleri
        const fuelTypeIdList = parseIds(fuelTypeIds);

        if (fuelTypeIdList === null) {
            return NextResponse.json(
                { message: "Geçersiz yakıt türü." },
                { status: 400 }
            );
        }
        if (fuelTypeIdList.length > 0) {
            where.fuelTypeId = { in: fuelTypeIdList };
        }

        // Fiyat aralığı.
        const priceFilter: Prisma.DecimalFilter = {};          // DecimalFilter, Prisma'nın Decimal türündeki alanları filtrelemek için otomatik oluşturduğu bir tip.

        if (minPrice !== null && minPrice !== "") {
            const value = Number(minPrice);
            if (!Number.isFinite(value) || value < 0) {
                return NextResponse.json(
                    { message: "Minimum fiyat geçersiz." },
                    { status: 400 }
                );
            }
            priceFilter.gte = new Prisma.Decimal(value);
        }

        if (maxPrice !== null && maxPrice !== "") {
            const value = Number(maxPrice);
            if (!Number.isFinite(value) || value < 0) {
                return NextResponse.json(
                    { message: "Maksimum fiyat geçersiz." },
                    { status: 400 }
                );
            }
            priceFilter.lte = new Prisma.Decimal(value);
        }

        if (
            priceFilter.gte !== undefined &&
            priceFilter.lte !== undefined
        ) {
            const minPrice = Number(priceFilter.gte);
            const maxPrice = Number(priceFilter.lte);

            if (
                !Number.isFinite(minPrice) ||
                !Number.isFinite(maxPrice) ||
                minPrice > maxPrice
            ) {
                return NextResponse.json(
                    { message: "Fiyat aralığı geçersiz." },
                    { status: 400 }
                );
            }
        }

        if (Object.keys(priceFilter).length > 0) {
            where.dailyPrice = priceFilter;
        }

        // Tarih verilirse yalnızca kiralanabilir araçları getir.
        if (start && end) {
            where.reservations = {
                none: {                                         // none, belirtilen koşulları sağlayan araçları getirme.
                    startDate: { lt: end },
                    endDate: { gt: start },
                    status: { notIn: ["CANCELLED"] },
                },
            };
        }


        const orderBy: Prisma.VehicleOrderByWithRelationInput =      // OrderBy, prismanın sunduğu sıralama tipi.
            sort === "price-desc"
                ? { dailyPrice: "desc" }
                : sort === "newest"
                    ? { createdAt: "desc" }
                    : { dailyPrice: "asc" };

        const [vehicles, categories, transmissions, fuelTypes] =
            await Promise.all([
                prisma.vehicle.findMany({
                    where,
                    include: {
                        brand: true,
                        model: true,
                        category: true,
                        transmission: true,
                        fuelType: true,

                        // Aracın görsellerini getir.
                        images: {
                            orderBy: {
                                id: "asc",
                            },
                            take: 1, // Liste kartında ilk görseli kullanacağız.
                        },
                    },
                    orderBy,

                }),

                prisma.category.findMany({ orderBy: { name: "asc" } }),
                prisma.transmission.findMany({ orderBy: { name: "asc" } }),
                prisma.fuelType.findMany({ orderBy: { name: "asc" } }),
            ]);

        return NextResponse.json({
            vehicles,
            filters: { categories, transmissions, fuelTypes },
        });

    } catch (error) {
        console.error("Araç listesi hatası:", error);

        return NextResponse.json(
            { message: "Araçlar yüklenirken bir hata oluştu." },
            { status: 500 }
        );
    }
}