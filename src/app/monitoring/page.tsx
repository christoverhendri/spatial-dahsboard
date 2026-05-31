import TopNav from "@/components/TopNav";
import { BarChart2, CheckCircle } from "lucide-react";

export default function Monitoring() {
  return (
    <>
      <TopNav title="Monitoring & Hasil" subtitle="Pantau kinerja, hasil belajar, dan dampak program" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-12 text-center max-w-2xl mx-auto mt-12">
          <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <BarChart2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Modul Monitoring Sedang Dalam Pengembangan</h2>
          <p className="text-gray-500 mb-8">
            Halaman ini nantinya akan menampilkan grafik detail terkait capaian belajar,
            hasil asesmen nasional per jenjang, serta tracking gaji awal alumni.
          </p>
          <div className="inline-flex items-center text-sm font-medium text-green-600 bg-green-50 px-4 py-2 rounded-full">
            <CheckCircle className="w-4 h-4 mr-2" /> Data terhubung dengan sistem pusat
          </div>
        </div>
      </main>
    </>
  );
}
