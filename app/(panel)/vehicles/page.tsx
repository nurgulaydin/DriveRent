"use client"

import { CalendarDays, Users, BriefcaseBusiness } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Vehicle = {
  id: number;
  dailyPrice: number | string;
  seats: number;
  luggage: number;

  brand: {
    name: string;
  };

  model: {
    name: string;
  };

  category: {
    name: string;
  };

  transmission: {
    name: string;
  };

  fuelType: {
    name: string;
  };

  images: {
    imageUrl: string;
  }[];
};

type VehicleApiResponse = {
  vehicles: Vehicle[];
  filters: {
    categories: { id: number; name: string }[];
    transmissions: { id: number; name: string }[];
    fuelTypes: { id: number; name: string }[];
  };
};

const VehiclesPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [currentPage, setCurrentPage] = useState(1);
  const [startDate, setStartDate] = useState(
    searchParams.get("startDate") ?? ""
  );

  const [endDate, setEndDate] = useState(
    searchParams.get("endDate") ?? ""
  );

  const [categoryIds, setCategoryIds] = useState<string[]>([]);
  const [transmissionIds, setTransmissionIds] = useState<string[]>([]);
  const [fuelTypeIds, setFuelTypeIds] = useState<string[]>([]);

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [debouncedMinPrice, setDebouncedMinPrice] = useState(minPrice);
  const [debouncedMaxPrice, setDebouncedMaxPrice] = useState(maxPrice);

  const [sort, setSort] = useState("price-asc");

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [filters, setFilters] = useState<VehicleApiResponse["filters"]>({
    categories: [],
    transmissions: [],
    fuelTypes: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const itemsPerPage = 5;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedMinPrice(minPrice);
      setDebouncedMaxPrice(maxPrice);
    }, 500);

    return () => clearTimeout(timer);
  }, [minPrice, maxPrice]);

  useEffect(() => {
    // Yalnızca bir tarih seçilmişse API'ye hatalı istek göndermeyelim.
    if (Boolean(startDate) !== Boolean(endDate)) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();    // devam eden bir API isteğini iptal edebilmemizi sağlayan bir nesne oluşturur.

    async function fetchVehicles() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (startDate && endDate) {
          params.set("startDate", startDate);
          params.set("endDate", endDate);
        }

        categoryIds.forEach((id) => {
          params.append("categoryId", id);
        });

        transmissionIds.forEach((id) => {
          params.append("transmissionId", id);
        });

        fuelTypeIds.forEach((id) => {
          params.append("fuelTypeId", id);          // set() aynı isimli parametreyi tekrar yazdığında önceki değerin üzerine yazar; append() yeni bir değer ekler.
        });


        if (debouncedMinPrice !== "") {
          params.set("minPrice", debouncedMinPrice);
        }

        if (debouncedMaxPrice !== "") {
          params.set("maxPrice", debouncedMaxPrice);
        }

        params.set("sort", sort);

        const query = params.toString();

        const response = await fetch(
          `/api/vehicles/all-vehicles${query ? `?${query}` : ""}`,
          { signal: controller.signal }                                // oluşturduğumuz controller nesnesinin isteği takip etmesini sağlar.
        );

        const data: VehicleApiResponse & {
          error?: string;
          message?: string;
        } = await response.json();


        if (response.status === 401 && data.error === "AUTH_EXPIRED") {
          setError(data.message ?? "Oturumunuz sona erdi.")
          setTimeout(() => { router.replace("/auth/login") }, 2000)
          return;
        }
        if (!response.ok) {
          throw new Error(data.message ?? "Araçlar yüklenemedi.");  // Bir hata oluşturup programın normal akışını durdurarak hatayı ilgili catch bloğuna iletir.
        }

        setVehicles(data.vehicles);
        setFilters(data.filters);
        setCurrentPage(1);

      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {    // Bu bölüm, isteğin iptal edilmesini normal bir hata durumundan ayırır.
          return;
        }
        // İstek iptal edilmişse return çalışır ve catch bloğunun geri kalanı çalışmaz.
        // Böylece iptal edilmiş bir istek için kullanıcıya gereksiz bir hata mesajı göstermeyiz.

        setError(
          err instanceof Error
            ? err.message
            : "Araçlar yüklenirken bir hata oluştu."
        );

      } finally {
        // controller.signal.aborted, isteğin iptal edilip edilmediğini bildirir.
        if (!controller.signal.aborted) {    // false ise iptal edilmemiş, true ise iptal edilmiş.
          setLoading(false);
        }
      }
    }

    fetchVehicles();

    return () => controller.abort();   // Bu satır çalıştığında devam eden fetch isteği iptal edilir.
  }, [
    startDate,
    endDate,
    categoryIds,
    transmissionIds,
    fuelTypeIds,
    debouncedMinPrice,
    debouncedMaxPrice,
    sort,
  ]);

  const totalPages = Math.ceil(vehicles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentVehicles = vehicles.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="w-full">
      <div className="relative h-60">

        {/* ARKA PLAN GÖRSELİ */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hero-car.jpg')",
          }}
        />
        {/* Görselin üzerindeki karartma */}
        <div className="absolute inset-0 bg-black/65" />

        {/* Sayfa başlığı */}
        <div className="relative z-10 max-w-295 mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-2 text-sm text-slate-50 ">
            <Link href="/">Ana Sayfa</Link>
            <span>/</span>
            <span className="font-medium text-[#0290e9]">
              Araçlar
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-50">
            Kiralık Araçlar
          </h1>

          <p className="mt-4 text-md text-slate-50 sm:text-base">
            İhtiyacınıza en uygun aracı bulun ve hemen rezervasyon yapın.
          </p>
        </div>
      </div>

      {/* Filtreler ve araç kartları */}
      <main className="min-h-screen">
        <div className="mx-auto max-w-295 px-4 py-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-2 px-4 py-2 text-s text-[#3f94c9] cursor-pointer">
            <CalendarDays />

            {/* Alış tarihi */}
            <label className="relative">
              <span>
                {startDate
                  ? new Date(`${startDate}T12:00:00`).toLocaleDateString("tr-TR", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                  : "Alış tarihi seç"}
              </span>

              <input
                type="date"
                aria-label="Alış tarihi"
                value={startDate}
                max={endDate || undefined}
                onChange={(e) => setStartDate(e.target.value)}
                onClick={(e) => e.currentTarget.showPicker()}
                className="absolute inset-0 h-full w-full opacity-0"
              />
            </label>

            <span>-</span>

            {/* Teslim tarihi */}
            <label className="relative">
              <span>
                {endDate
                  ? new Date(`${endDate}T12:00:00`).toLocaleDateString("tr-TR", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                  : "Teslim tarihi seç"}
              </span>

              <input
                type="date"
                aria-label="Teslim tarihi"
                value={endDate}
                min={startDate || undefined}
                onChange={(e) => setEndDate(e.target.value)}
                onClick={(e) => e.currentTarget.showPicker()}
                className="absolute inset-0 h-full w-full opacity-0"
              />
            </label>

            {/* Gün sayısı */}
            {startDate && endDate && startDate < endDate && (
              <span className="shrink-0 text-slate-500">
                ({Math.round(
                  (new Date(`${endDate}T00:00:00`).getTime() -
                    new Date(`${startDate}T00:00:00`).getTime()) /
                  (1000 * 60 * 60 * 24)
                )} gün)
              </span>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
            {/* Sol filtre paneli */}
            <div className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                  Filtreler
                </h2>

                <button
                  type="button"
                  onClick={() => {
                    setCategoryIds([]);
                    setTransmissionIds([]);
                    setFuelTypeIds([]);
                    setMinPrice("");
                    setMaxPrice("");
                    setDebouncedMinPrice("");
                    setDebouncedMaxPrice("");
                    setSort("price-asc");
                    setCurrentPage(1);
                  }}
                  className="text-sm font-medium text-[#0290e9] hover:text-[#0775b9]"
                >
                  Temizle
                </button>
              </div>

              {/* Vites türü */}
              <section className="border-b border-slate-100 pb-5">
                <h3 className="mb-3 text-sm font-semibold text-slate-800">
                  Vites Türü
                </h3>

                <div className="space-y-3">
                  {filters.transmissions.map((item) => (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"
                    >
                      <input
                        type="checkbox"
                        checked={transmissionIds.includes(String(item.id))}
                        onChange={() => {
                          setTransmissionIds((previous) =>
                            previous.includes(String(item.id))
                              ? previous.filter((id) => id !== String(item.id))
                              : [...previous, String(item.id)]
                          );
                          setCurrentPage(1);
                        }}
                        className="size-4 rounded border-slate-300 accent-blue-600"
                      />
                      {item.name}
                    </label>
                  ))}
                </div>
              </section>

              {/* Yakıt türü */}
              <section className="border-b border-slate-100 py-5">
                <h3 className="mb-3 text-sm font-semibold text-slate-800">
                  Yakıt Türü
                </h3>

                <div className="space-y-3">
                  {filters.fuelTypes.map((item) => (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"
                    >
                      <input
                        type="checkbox"
                        checked={fuelTypeIds.includes(String(item.id))}
                        onChange={() => {
                          setFuelTypeIds((previous) =>
                            previous.includes(String(item.id))
                              ? previous.filter((id) => id !== String(item.id))
                              : [...previous, String(item.id)]
                          );
                          setCurrentPage(1);
                        }}
                        className="size-4 rounded border-slate-300 accent-blue-600"
                      />
                      {item.name}
                    </label>
                  ))}
                </div>
              </section>

              {/* Araç tipi */}
              <section className="border-b border-slate-100 py-5">
                <h3 className="mb-3 text-sm font-semibold text-slate-800">
                  Araç Tipi
                </h3>

                <div className="space-y-3">
                  {filters.categories.map((item) => (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"
                    >
                      <input
                        type="checkbox"
                        checked={categoryIds.includes(String(item.id))}
                        onChange={() => {
                          setCategoryIds((previous) =>
                            previous.includes(String(item.id))
                              ? previous.filter((id) => id !== String(item.id))
                              : [...previous, String(item.id)]
                          );
                          setCurrentPage(1);
                        }}
                        className="size-4 rounded border-slate-300 accent-blue-600"
                      />
                      {item.name}
                    </label>
                  ))}
                </div>
              </section>

              {/* Günlük fiyat aralığı */}
              <section className="pt-5">
                <h3 className="mb-4 text-sm font-semibold text-slate-800">
                  Günlük Fiyat Aralığı
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="minPrice"
                      className="mb-1.5 block text-xs text-slate-500"
                    >
                      En az (₺)
                    </label>

                    <input
                      id="minPrice"
                      type="number"
                      min="0"
                      value={minPrice}
                      onChange={(e) => {
                        setMinPrice(e.target.value);
                        setCurrentPage(1);
                      }}
                      placeholder="1.000"
                      className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="maxPrice"
                      className="mb-1.5 block text-xs text-slate-500"
                    >
                      En fazla (₺)
                    </label>

                    <input
                      id="maxPrice"
                      type="number"
                      min="0"
                      value={maxPrice}
                      onChange={(e) => {
                        setMaxPrice(e.target.value);
                        setCurrentPage(1);
                      }}
                      placeholder="5.000"
                      className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

              </section>
            </div>

            <section className="space-y-4">

              <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold text-slate-900"> {vehicles.length} araç </span>
                    bulundu
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    id="sort"
                    value={sort}
                    onChange={(e) => {
                      setSort(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 sm:w-52"
                  >
                    <option value="price-asc">
                      Fiyat (Düşükten yükseğe)
                    </option>
                    <option value="price-desc">
                      Fiyat (Yüksekten düşüğe)
                    </option>
                    <option value="newest">
                      En yeni araçlar
                    </option>
                  </select>
                </div>
              </div>

              {loading && (
                <p className="rounded-xl bg-white p-6 text-center text-sm text-slate-600">
                  Araçlar yükleniyor...
                </p>
              )}

              {!loading && error && (
                <p role="alert" className="rounded-xl bg-white p-6 text-center text-sm text-red-600">
                  {error}
                </p>
              )}

              {!loading && !error && vehicles.length === 0 && (
                <p className="rounded-xl bg-white p-6 text-center text-sm text-slate-600">
                  Seçtiğiniz tarihlerde müsait araç bulunamadı.
                </p>
              )}

              {/* Araç kartları */}
              {!loading && !error && currentVehicles.map((vehicle) => (

                < div
                  key={vehicle.id}
                  className="group flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition hover:border-blue-200 hover:shadow-md sm:flex-row sm:items-center sm:p-4"
                >
                  {/* Araç görseli */}
                  < div className="h-44 w-full shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:h-28 sm:w-40" >
                    <img
                      src={
                        vehicle.images.length > 0
                          ? `/images/cars/${vehicle.images[0].imageUrl}`
                          : "/images/cars/no-image.jpg"
                      }
                      alt={`${vehicle.brand.name} ${vehicle.model.name}`}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Araç bilgileri */}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                      {vehicle.brand.name}
                    </p>

                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                      {vehicle.model.name}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span>{vehicle.category.name}</span>
                      <span className="text-slate-300">•</span>
                      <span>{vehicle.transmission.name}</span>
                      <span className="text-slate-300">•</span>
                      <span>{vehicle.fuelType.name}</span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Users size={15} className="text-slate-400" />
                        <span>{vehicle.seats} Koltuk</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <BriefcaseBusiness size={15} className="text-slate-400" />
                        <span>{vehicle.luggage} Bagaj</span>
                      </div>
                    </div>
                  </div>

                  {/* Fiyat ve buton */}
                  <div className="flex shrink-0 items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:w-36 sm:flex-col sm:items-stretch sm:justify-center sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                    <div>
                      <p className="text-xl font-bold text-slate-900">
                        {Number(vehicle.dailyPrice).toLocaleString("tr-TR")} ₺
                      </p>
                      <p className="text-xs text-slate-500">/ günlük</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const params = new URLSearchParams();

                        if (startDate && endDate) {
                          params.set("startDate", startDate);
                          params.set("endDate", endDate);
                        }
                        const query = params.toString();

                        router.push(`/vehicles/${vehicle.id}${query ? `?${query}` : ""}`)
                      }}
                      className="rounded-lg bg-[#0875b9] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06649f]"
                    >
                      İncele
                    </button>
                  </div>
                </div>
              ))}

              {totalPages > 1 && (
                <nav
                  aria-label="Araç listesi sayfaları"
                  className="flex flex-wrap items-center justify-center gap-2 pt-4"
                >
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() =>
                      setCurrentPage((page) => Math.max(1, page - 1))
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Önceki
                  </button>

                  {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                    (page) => (
                      <button
                        key={page}
                        type="button"
                        aria-current={currentPage === page ? "page" : undefined}
                        onClick={() => setCurrentPage(page)}
                        className={`size-10 rounded-lg border text-sm font-medium transition ${currentPage === page
                          ? "border-[#0875b9] bg-[#0875b9] text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-blue-400"
                          }`}
                      >
                        {page}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      setCurrentPage((page) => Math.min(totalPages, page + 1))
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Sonraki
                  </button>
                </nav>
              )}

            </section>
          </div>
        </div >
      </main >
    </div >

  )
}

export default VehiclesPage