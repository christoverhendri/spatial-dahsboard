"use client";

import TopNav from "@/components/TopNav";
import KPICard from "@/components/KPICard";
import { AlertTriangle, Home, Calendar, Users, Briefcase, ChevronRight, Download, Filter, MapPin, CheckCircle } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

const MapDashboard = dynamic(() => import("@/components/MapDashboard"), { ssr: false });

export default function ModulHulu() {
  const [selectedRegion, setSelectedRegion] = useState<{ name: string; data: any } | null>(null);

  return (
    <>
      <TopNav
        title="Modul Hulu"
        subtitle="Early Warning Putus Sekolah"
      />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="grid grid-cols-5 gap-4 mb-8">
          <KPICard
            title="Siswa Tidak Masuk ≥ 7 Hari"
            value="1.248.596"
            subtitle=""
            icon={AlertTriangle}
            trend="2,73% dari total siswa aktif"
            trendUp={false}
            iconBgColor="bg-red-100"
            iconColor="text-red-500"
          />
          <KPICard
            title="Sekolah Terdampak"
            value="12.843"
            icon={Home}
            trend="8,6% dari total sekolah"
            trendUp={false}
            iconBgColor="bg-orange-100"
            iconColor="text-orange-500"
          />
          <KPICard
            title="Kecamatan Terdampak"
            value="3.287"
            icon={MapPin}
            trend="38,4% dari total kecamatan"
            trendUp={false}
            iconBgColor="bg-purple-100"
            iconColor="text-purple-500"
          />
          <KPICard
            title="Rata-rata Hari Absen"
            value="9,3 hari"
            icon={Calendar}
            trend="dari siswa terdampak"
            trendUp={false}
            iconBgColor="bg-blue-100"
            iconColor="text-blue-500"
          />
          <KPICard
            title="Sudah Diintervensi"
            value="312.784"
            icon={CheckCircle}
            trend="25,1% dari total kasus"
            trendUp={true}
            iconBgColor="bg-green-100"
            iconColor="text-green-500"
          />
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-8 bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">Peta Frekuensi Siswa Tidak Masuk ≥ 7 Hari Berturut-turut</h3>
              <div className="flex gap-2">
                <select className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm">
                  <option>Kecamatan</option>
                  <option>Kabupaten</option>
                </select>
                <button className="flex items-center border border-gray-200 rounded-lg px-3 py-1.5 text-sm hover:bg-gray-50">
                  <Filter className="w-4 h-4 mr-2" /> Filter
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-500 mb-4">Jumlah siswa per kecamatan</p>
            <div className="flex-1 bg-gray-50 rounded-lg overflow-hidden min-h-[400px]">
              <MapDashboard onRegionClick={(name, data) => setSelectedRegion({ name, data })} />
            </div>
            <div className="flex items-center justify-between mt-4 border-t pt-4">
               <span className="text-xs font-medium text-gray-500">Jumlah Siswa</span>
               <div className="flex gap-1 text-xs text-center w-2/3">
                 <div className="flex-1 bg-orange-100 p-1 text-orange-800 rounded-l">1 - 500</div>
                 <div className="flex-1 bg-orange-300 p-1 text-orange-900">501 - 2.000</div>
                 <div className="flex-1 bg-orange-500 p-1 text-white">2.001 - 5.000</div>
                 <div className="flex-1 bg-red-500 p-1 text-white">5.001 - 10.000</div>
                 <div className="flex-1 bg-red-700 p-1 text-white rounded-r">{"> 10.000"}</div>
               </div>
            </div>
          </div>

          <div className="col-span-4 flex flex-col gap-6">
            <div className="bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-800">Detail Wilayah</h3>
                {selectedRegion && (
                  <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full flex items-center font-bold">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-1.5 animate-pulse"></span>
                    Frekuensi Tinggi
                  </span>
                )}
              </div>
              
              {!selectedRegion ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <MapPin className="w-12 h-12 text-gray-300 mb-3" />
                  <p className="text-gray-500 font-medium text-sm">Klik wilayah di peta untuk melihat detail</p>
                </div>
              ) : (
                <>
                  <p className="text-sm text-gray-800 font-bold mb-4">{selectedRegion.name}</p>
                  
                  <div className="flex border-b border-gray-200 mb-4">
                    <button className="pb-2 border-b-2 border-primary text-primary font-bold text-sm px-4">Ringkasan</button>
                    <button className="pb-2 text-gray-500 hover:text-gray-700 font-medium text-sm px-4">Tren</button>
                    <button className="pb-2 text-gray-500 hover:text-gray-700 font-medium text-sm px-4">Intervensi</button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                      <p className="text-xs text-gray-500 mb-1">Total Siswa Aktif</p>
                      <p className="text-xl font-bold text-gray-800">
                        {((selectedRegion.data?.MURID_SD || 0) + (selectedRegion.data?.MURID_SMP || 0) + (selectedRegion.data?.MURID_SMA || 0)).toLocaleString("id-ID")}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                      <p className="text-xs text-gray-500 mb-1">Tingkat Kemiskinan</p>
                      <p className="text-xl font-bold text-red-500">{selectedRegion.data?.KEMISKINAN || 0}%</p>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mt-4">
                    <h4 className="text-sm font-bold text-blue-800 mb-2">Insight {selectedRegion.name}</h4>
                    <ul className="text-xs text-blue-800 space-y-2 list-disc pl-4 marker:text-blue-400">
                      <li>Tingkat putus sekolah (APS) 16-18 tahun mencapai {selectedRegion.data?.APS_16_18 || 0}%.</li>
                      <li>Diperlukan intervensi tingkat lanjut untuk anak usia sekolah menengah.</li>
                    </ul>
                  </div>
                </>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-6 flex-1">
               <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-800">Rekomendasi Intervensi Otomatis</h3>
                <a href="#" className="text-xs text-blue-600 font-medium">Lihat Semua</a>
              </div>
              
              {!selectedRegion ? (
                <p className="text-sm text-gray-500 text-center py-8">Pilih wilayah terlebih dahulu</p>
              ) : (
                <div className="space-y-4">
                  <div className="border border-gray-100 rounded-lg p-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg mt-1 shrink-0"><Users className="w-4 h-4"/></div>
                        <div>
                          <h4 className="text-sm font-bold text-gray-800">Kunjungan Rumah</h4>
                          <p className="text-xs text-gray-500 mt-1">Terdapat tingginya angka absen di {selectedRegion.name}. Prioritaskan kunjungan guru.</p>
                        </div>
                      </div>
                    </div>
                    <button className="mt-3 w-full bg-white border border-gray-200 text-gray-700 text-xs font-bold py-2 rounded-md hover:bg-gray-50">
                      Buat Tugas
                    </button>
                  </div>
                  <div className="border border-gray-100 rounded-lg p-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-green-100 text-green-600 rounded-lg mt-1 shrink-0"><AlertTriangle className="w-4 h-4"/></div>
                        <div>
                          <h4 className="text-sm font-bold text-gray-800">Bantuan Ekonomi / Bansos</h4>
                          <p className="text-xs text-gray-500 mt-1">Tingkat kemiskinan {selectedRegion.data?.KEMISKINAN || 0}%, usulkan subsidi pendidikan.</p>
                        </div>
                      </div>
                    </div>
                    <button className="mt-3 w-full bg-blue-600 border border-blue-600 text-white text-xs font-bold py-2 rounded-md hover:bg-blue-700">
                      Usulkan Bantuan
                    </button>
                  </div>
                </div>
              )}
            </div>
        </div>
      </main>
    </>
  );
}

// Fix missing imports since this is dynamically rendering
import { MapPin, CheckCircle } from "lucide-react";
