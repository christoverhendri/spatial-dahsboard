"use client";

import TopNav from "@/components/TopNav";
import KPICard from "@/components/KPICard";
import { Users, CheckCircle, School, Activity, Briefcase, MapPin, ChevronRight, FileText, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

// Dynamically import Map component to avoid SSR issues with Leaflet
const MapDashboard = dynamic(() => import("@/components/MapDashboard"), { ssr: false });
const AlumniCarousel = dynamic(() => import("@/components/AlumniCarousel"), { ssr: false });

export default function Home() {
  const [activeTab, setActiveTab] = useState("Peta Sebaran");
  const [modalData, setModalData] = useState<{ title: string; content: string } | null>(null);

  return (
    <>
      <TopNav
        title="Beranda"
        subtitle="Ringkasan program & dampak Sekolah Rakyat untuk masa depan anak Indonesia"
      />
      
      {/* Modal Backdrop */}
      {modalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-[500px] max-w-[90vw] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-gray-50">
              <h3 className="font-bold text-gray-800 text-lg">{modalData.title}</h3>
              <button 
                onClick={() => setModalData(null)}
                className="text-gray-400 hover:text-gray-600 bg-gray-200/50 hover:bg-gray-200 rounded-full p-1 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{modalData.content}</p>
            </div>
            <div className="p-5 border-t border-gray-100 bg-gray-50 flex justify-end">
              <button 
                onClick={() => setModalData(null)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 p-8 overflow-y-auto relative">
        {/* KPI Cards Row */}
        <div className="grid grid-cols-5 gap-4 mb-8">
          <KPICard
            title="Anak Terlayani SR"
            value="48.352"
            subtitle="siswa"
            icon={Users}
            trend="6,2% dari bulan lalu"
            trendUp={true}
            iconBgColor="bg-blue-100"
            iconColor="text-blue-600"
          />
          <KPICard
            title="Lulusan SR Bekerja Layak"
            value="12.846"
            subtitle="alumni"
            icon={CheckCircle}
            trend="8,1% dari bulan lalu"
            trendUp={true}
            iconBgColor="bg-green-100"
            iconColor="text-green-600"
          />
          <KPICard
            title="Sekolah Rakyat Aktif"
            value="166"
            subtitle="sekolah"
            icon={School}
            trend="2 sekolah baru"
            trendUp={true}
            iconBgColor="bg-orange-100"
            iconColor="text-orange-600"
          />
          <KPICard
            title="Tingkat Retensi SR"
            value="94,2%"
            icon={Activity}
            trend="1,4% dari bulan lalu"
            trendUp={true}
            iconBgColor="bg-purple-100"
            iconColor="text-purple-600"
          />
          <KPICard
            title="Penyerapan Kerja Alumni"
            value="76,8%"
            subtitle="di sektor formal & layak"
            icon={Briefcase}
            trend="5,3% dari bulan lalu"
            trendUp={true}
            iconBgColor="bg-blue-100"
            iconColor="text-blue-600"
          />
        </div>

        <div className="grid grid-cols-12 gap-6 mb-8">
          {/* Map Section */}
          <div className="col-span-7 bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-6 flex flex-col">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Sebaran Sekolah Rakyat & Capaian Program</h3>
            <div className="flex space-x-6 border-b border-gray-100 mb-4">
              {["Peta Sebaran", "Anak Terlayani", "Tingkat Retensi", "Penyerapan Kerja"].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 text-sm font-semibold transition-colors ${
                    activeTab === tab 
                      ? "border-b-2 border-primary text-primary" 
                      : "text-gray-500 hover:text-gray-700 font-medium border-b-2 border-transparent"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex-1 bg-gray-50 rounded-lg overflow-hidden min-h-[300px] mb-4 relative">
              <MapDashboard />
              
              {/* Overlay for Tabs other than Peta Sebaran */}
              {activeTab !== "Peta Sebaran" && (
                <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-[1000] flex items-center justify-center p-8 text-center animate-in fade-in duration-300">
                  <div>
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      {activeTab === "Anak Terlayani" && <Users className="w-8 h-8" />}
                      {activeTab === "Tingkat Retensi" && <Activity className="w-8 h-8" />}
                      {activeTab === "Penyerapan Kerja" && <Briefcase className="w-8 h-8" />}
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-2">Data {activeTab}</h4>
                    <p className="text-gray-500 max-w-md mx-auto text-sm">
                      Visualisasi peta khusus untuk metrik <span className="font-semibold text-blue-600">{activeTab}</span> sedang dalam pengembangan. Data tabel tersedia di modul Laporan.
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-4 gap-4 mt-auto">
              <div>
                <p className="text-xs text-gray-500 mb-1">Sekolah Rakyat</p>
                <div className="flex items-center text-xs mb-1">
                  <span className="w-2 h-2 rounded-full bg-blue-600 mr-2"></span> Aktif (166)
                </div>
                <div className="flex items-center text-xs">
                  <span className="w-2 h-2 rounded-full bg-orange-400 mr-2"></span> Dalam Pembangunan (101)
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Kapasitas Terpakai</p>
                <p className="text-lg font-bold text-gray-800">48.352 <span className="text-xs text-gray-400 font-normal">/ 540.000</span></p>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                  <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: "9%" }}></div>
                </div>
                <p className="text-right text-[10px] text-gray-400 mt-1">9,0%</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Kapasitas Tersedia</p>
                <p className="text-lg font-bold text-gray-800">491.648</p>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                  <div className="bg-green-500 h-1.5 rounded-full" style={{ width: "91%" }}></div>
                </div>
                <p className="text-right text-[10px] text-gray-400 mt-1">91,0%</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Kebutuhan Nasional (ATS)</p>
                <p className="text-lg font-bold text-red-600">2,92 Juta</p>
                <p className="text-[10px] text-gray-400 mt-2">Sumber: Susenas 2024</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-4 italic">Klik titik pada peta untuk melihat detail wilayah</p>
          </div>

          {/* Carousel Section */}
          <div className="col-span-5 bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">Kisah Nyata, Masa Depan Nyata</h3>
              <button 
                onClick={() => setModalData({
                  title: "Kisah Sukses Alumni",
                  content: "Menampilkan daftar lengkap ribuan alumni Sekolah Rakyat yang telah berhasil mendapatkan pekerjaan layak dan mengubah nasib keluarganya.\n\n(Dummy Data: Fitur daftar alumni sedang dalam pengembangan)"
                })}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center"
              >
                Lihat Semua Kisah <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-4">Alumni Sekolah Rakyat yang kini bekerja layak & membanggakan keluarga</p>
            
            <div className="flex-1 mb-4 relative rounded-xl overflow-hidden min-h-[240px]">
              <AlumniCarousel />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-auto">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Briefcase className="w-4 h-4 text-orange-500" />
                  <span className="font-bold text-lg text-gray-800">12.846</span>
                </div>
                <p className="text-xs text-gray-600 font-medium mb-1">Alumni Bekerja Layak</p>
                <p className="text-[10px] text-green-600">↑ 8,1% dari bulan lalu</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Activity className="w-4 h-4 text-blue-500" />
                  <span className="font-bold text-lg text-gray-800">76,8%</span>
                </div>
                <p className="text-xs text-gray-600 font-medium mb-1">Bekerja di Sektor Formal</p>
                <p className="text-[10px] text-green-600">↑ 5,3% dari bulan lalu</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-[10px] font-bold">Rp</div>
                  <span className="font-bold text-lg text-gray-800">5,2 Juta</span>
                </div>
                <p className="text-xs text-gray-600 font-medium mb-1">Rata-rata Gaji Awal</p>
                <p className="text-[10px] text-green-600">↑ 7,4% dari bulan lalu</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-purple-500" />
                  <span className="font-bold text-lg text-gray-800">8 dari 10</span>
                </div>
                <p className="text-xs text-gray-600 font-medium mb-1">Alumni Bantu Keluarga</p>
                <p className="text-[10px] text-gray-400">Sumber: Tracer Study 2024</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-8 bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Alur Program: Dari Pencegahan Hingga Masa Depan</h3>
            <div className="flex items-center justify-between">
              
              <div className="flex-1 border rounded-xl p-4 border-blue-100 bg-blue-50/50 relative">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                    <Activity className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-gray-800">Modul Hulu</span>
                </div>
                <p className="text-xs text-gray-500 mb-3">Pencegahan Putus Sekolah</p>
                <h4 className="text-xl font-bold text-red-500 mb-1">1.248.596</h4>
                <p className="text-xs text-gray-600 mb-3">siswa terdeteksi berisiko</p>
                <a href="/modul-hulu" className="text-xs text-blue-600 font-medium flex items-center hover:underline">
                  Lihat Early Warning <ChevronRight className="w-3 h-3 ml-1" />
                </a>
              </div>

              <div className="w-8 flex items-center justify-center text-gray-300 mx-2">
                <ChevronRight className="w-6 h-6" />
              </div>

              <div className="flex-1 border rounded-xl p-4 border-orange-100 bg-orange-50/50 relative">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-gray-800">Modul Tengah</span>
                </div>
                <p className="text-xs text-gray-500 mb-3">Alokasi & Verifikasi Kursi</p>
                <h4 className="text-xl font-bold text-gray-800 mb-1">540.000</h4>
                <p className="text-xs text-gray-600 mb-3">kapasitas nasional</p>
                <a href="/modul-tengah" className="text-xs text-blue-600 font-medium flex items-center hover:underline">
                  Lihat Alokasi Kursi <ChevronRight className="w-3 h-3 ml-1" />
                </a>
              </div>

              <div className="w-8 flex items-center justify-center text-gray-300 mx-2">
                <ChevronRight className="w-6 h-6" />
              </div>

              <div className="flex-1 border rounded-xl p-4 border-green-100 bg-green-50/50 relative">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-gray-800">Hasil & Dampak</span>
                </div>
                <p className="text-xs text-gray-500 mb-3">Masa Depan yang Lebih Baik</p>
                <h4 className="text-xl font-bold text-green-600 mb-1">12.846</h4>
                <p className="text-xs text-gray-600 mb-3">alumni bekerja layak</p>
                <a href="/monitoring" className="text-xs text-blue-600 font-medium flex items-center hover:underline">
                  Lihat Hasil Program <ChevronRight className="w-3 h-3 ml-1" />
                </a>
              </div>

            </div>
          </div>

          <div className="col-span-4 bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">Berita & Pembaruan</h3>
              <button 
                onClick={() => setModalData({
                  title: "Semua Berita",
                  content: "Daftar arsip berita dan rilis pers terkait program Sekolah Rakyat dari seluruh Indonesia.\n\n(Dummy Data: Modul berita lengkap sedang disiapkan)"
                })}
                className="text-sm text-gray-500 hover:text-gray-800 font-medium"
              >
                Lihat Semua
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center shrink-0">
                  <School className="w-6 h-6 text-blue-600" />
                </div>
                <div 
                  className="cursor-pointer group"
                  onClick={() => setModalData({
                    title: "SR 101 Permanen Resmi Beroperasi",
                    content: "Pemerintah hari ini meresmikan operasional penuh Sekolah Rakyat 101 yang kini memiliki gedung permanen. Fasilitas baru ini diharapkan mampu menambah kapasitas hingga 109.080 kursi di 12 provinsi prioritas.\n\nAcara peresmian dihadiri oleh menteri terkait dan sejumlah tokoh masyarakat lokal."
                  })}
                >
                  <h4 className="text-sm font-bold text-blue-700 group-hover:underline">SR 101 Permanen Resmi Beroperasi</h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-1 group-hover:text-gray-700">Menambah kapasitas 109.080 kursi untuk anak Indonesia.</p>
                  <p className="text-[10px] text-gray-400 mt-1">18 Mei 2025</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                <div className="w-12 h-12 bg-orange-100 rounded flex items-center justify-center shrink-0">
                  <Briefcase className="w-6 h-6 text-orange-600" />
                </div>
                <div 
                  className="cursor-pointer group"
                  onClick={() => setModalData({
                    title: "Kolaborasi Industri untuk Penyerapan Alumni SR",
                    content: "Konsorsium 12 perusahaan nasional hari ini menandatangani MoU untuk menyerap setidaknya 30% dari total lulusan Sekolah Rakyat tahun ini.\n\nSektor yang paling banyak membuka lowongan adalah Manufaktur, Teknologi, dan Logistik."
                  })}
                >
                  <h4 className="text-sm font-bold text-blue-700 group-hover:underline">Kolaborasi Industri untuk Penyerapan Alumni SR</h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-1 group-hover:text-gray-700">12 perusahaan nasional berkomitmen serap alumni SR.</p>
                  <p className="text-[10px] text-gray-400 mt-1">16 Mei 2025</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-green-100 rounded flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div 
                  className="cursor-pointer group"
                  onClick={() => setModalData({
                    title: "Bantuan Pendidikan untuk Keluarga Desil 1-2",
                    content: "Penyaluran dana bantuan langsung tunai (BLT) pendidikan tahap pertama telah mencapai 132.000 keluarga yang terdata dalam desil 1 dan 2.\n\nBantuan ini akan terus disalurkan secara bertahap hingga akhir tahun."
                  })}
                >
                  <h4 className="text-sm font-bold text-blue-700 group-hover:underline">Bantuan Pendidikan untuk Keluarga Desil 1-2</h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-1 group-hover:text-gray-700">132.000 keluarga menerima bantuan pendidikan.</p>
                  <p className="text-[10px] text-gray-400 mt-1">14 Mei 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
