import TopNav from "@/components/TopNav";
import { FileText, DownloadCloud } from "lucide-react";

export default function Laporan() {
  return (
    <>
      <TopNav title="Laporan" subtitle="Unduh laporan agregat dan analitik" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-12 text-center max-w-2xl mx-auto mt-12">
          <div className="w-20 h-20 bg-purple-50 text-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Pusat Laporan</h2>
          <p className="text-gray-500 mb-8">
            Fitur ekspor data ke format PDF dan Excel sedang disiapkan. 
            Nantinya Anda dapat mengunduh laporan bulanan tingkat nasional maupun provinsi.
          </p>
          <button className="inline-flex items-center text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition-colors cursor-not-allowed opacity-70">
            <DownloadCloud className="w-4 h-4 mr-2" /> Export PDF (Coming Soon)
          </button>
        </div>
      </main>
    </>
  );
}
