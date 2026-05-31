import TopNav from "@/components/TopNav";
import { Settings as SettingsIcon, ShieldCheck } from "lucide-react";

export default function Pengaturan() {
  return (
    <>
      <TopNav title="Pengaturan" subtitle="Konfigurasi sistem dan preferensi pengguna" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-12 text-center max-w-2xl mx-auto mt-12">
          <div className="w-20 h-20 bg-gray-100 text-gray-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <SettingsIcon className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Pengaturan Sistem</h2>
          <p className="text-gray-500 mb-8">
            Akses ke halaman ini dibatasi khusus untuk Administrator Bappenas tingkat pusat.
            Modul pengaturan integrasi API sedang dalam pemeliharaan.
          </p>
          <div className="inline-flex items-center text-sm font-medium text-amber-700 bg-amber-50 px-4 py-2 rounded-full">
            <ShieldCheck className="w-4 h-4 mr-2" /> Administrator Access Only
          </div>
        </div>
      </main>
    </>
  );
}
