"use client";

import TopNav from "@/components/TopNav";
import KPICard from "@/components/KPICard";
import { Users, School, Map, Calendar, ChevronRight, Download, Filter, Target } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

const MapDashboard = dynamic(() => import("@/components/MapDashboard"), { ssr: false });

export default function ModulTengah() {
  const [filter, setFilter] = useState("Kepadatan ATS");

  return (
    <>
      <TopNav
        title="Modul Tengah"
        subtitle="Alokasi & Verifikasi Kursi"
      />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="grid grid-cols-4 gap-4 mb-8">
          <KPICard
            title="Total Anak Tidak Sekolah (ATS)"
            value="2,92 Juta"
            subtitle="nasional"
            icon={Users}
            iconBgColor="bg-red-100"
            iconColor="text-red-500"
          />
          <KPICard
            title="Kapasitas SR Terpakai"
            value="48.352"
            icon={School}
            trend="9,0% dari target"
            trendUp={true}
            iconBgColor="bg-blue-100"
            iconColor="text-blue-500"
          />
          <KPICard
            title="Kapasitas SR Tersedia"
            value="491.648"
            icon={Map}
            trend="91,0% dari target"
            trendUp={true}
            iconBgColor="bg-green-100"
            iconColor="text-green-500"
          />
          <KPICard
            title="Rencana Penambahan SR"
            value="101"
            subtitle="lokasi baru"
            icon={Target}
            iconBgColor="bg-orange-100"
            iconColor="text-orange-500"
          />
        </div>

        <div className="grid grid-cols-12 gap-6 mb-8">
          <div className="col-span-8 bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">Peta Alokasi & Kebutuhan (Choropleth)</h3>
              <div className="flex gap-2">
                <select 
                  className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-blue-500"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="Kepadatan ATS">Kepadatan ATS</option>
                  <option value="Kemiskinan">Kemiskinan</option>
                </select>
                <button className="flex items-center border border-gray-200 rounded-lg px-3 py-1.5 text-sm hover:bg-gray-50">
                  <Filter className="w-4 h-4 mr-2" /> Filter
                </button>
              </div>
            </div>
            
            <div className="flex-1 bg-gray-50 rounded-lg overflow-hidden min-h-[400px]">
              <MapDashboard activeFilter={filter} />
            </div>
          </div>

          <div className="col-span-4 bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-6 flex flex-col">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Analisis Kebutuhan Wilayah</h3>
            <p className="text-sm text-gray-500 mb-4">Pilih wilayah pada peta untuk melihat detail alokasi.</p>
            
            <div className="flex-1 space-y-4">
              <div className="border border-gray-100 rounded-lg p-4 bg-blue-50/50">
                <h4 className="font-bold text-gray-800 mb-1">Rekomendasi Alokasi</h4>
                <p className="text-xs text-gray-600 mb-3">Berdasarkan data ATS dan tingkat kemiskinan, sistem merekomendasikan:</p>
                <div className="space-y-2">
                  <div className="bg-white p-2 rounded border border-gray-200 flex justify-between items-center">
                    <span className="text-xs font-medium">Penambahan Kapasitas</span>
                    <span className="text-sm font-bold text-blue-600">+12.500 kursi</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-gray-200 flex justify-between items-center">
                    <span className="text-xs font-medium">Fokus Jenjang</span>
                    <span className="text-sm font-bold text-orange-600">SMA / SMK</span>
                  </div>
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-4">
                <h4 className="font-bold text-gray-800 mb-3">Distribusi ATS per Jenjang</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">SD (7-12 th)</span>
                      <span className="font-bold">25%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="bg-blue-400 h-1.5 rounded-full" style={{ width: "25%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">SMP (13-15 th)</span>
                      <span className="font-bold">35%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: "35%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">SMA (16-18 th)</span>
                      <span className="font-bold">40%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: "40%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
