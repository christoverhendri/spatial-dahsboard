import TopNav from "@/components/TopNav";
import { School, MapPin } from "lucide-react";

export default function SekolahRakyat() {
  return (
    <>
      <TopNav title="Sekolah Rakyat" subtitle="Manajemen Data Institusi" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-12 text-center max-w-2xl mx-auto mt-12">
          <div className="w-20 h-20 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <School className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Direktori Sekolah Rakyat</h2>
          <p className="text-gray-500 mb-8">
            Modul ini akan menampilkan profil lengkap 166 Sekolah Rakyat aktif beserta
            101 sekolah yang sedang dalam tahap pembangunan di seluruh Indonesia.
          </p>
          <div className="inline-flex items-center text-sm font-medium text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
            <MapPin className="w-4 h-4 mr-2" /> Menjangkau 34 Provinsi
          </div>
        </div>
      </main>
    </>
  );
}
