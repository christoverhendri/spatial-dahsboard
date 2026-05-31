"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Map, Activity, BarChart2, FileText, Settings, RefreshCw } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/modul-tengah", label: "Modul Tengah\nAlokasi & Verifikasi Kursi", icon: Map },
  { href: "/modul-hulu", label: "Modul Hulu\nPencegahan Putus Sekolah", icon: Activity },
  { href: "/monitoring", label: "Monitoring & Hasil", icon: BarChart2 },
  { href: "/sekolah-rakyat", label: "Sekolah Rakyat", icon: Home },
  { href: "/laporan", label: "Laporan", icon: FileText },
  { href: "/pengaturan", label: "Pengaturan", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-primary text-white h-screen flex flex-col shrink-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold tracking-wider">LEGACY</h1>
        <p className="text-xs text-blue-200 mt-2 font-medium">
          Local-data Empowered
          <br />
          Geospatial Allocation
          <br />
          Child-risk System
        </p>
      </div>

      <nav className="flex-1 mt-6">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={clsx(
                    "flex items-center px-6 py-3 text-sm font-medium transition-colors border-l-4",
                    isActive
                      ? "bg-secondary border-blue-400 text-white"
                      : "border-transparent text-blue-100 hover:bg-secondary/50"
                  )}
                >
                  <Icon className="w-5 h-5 mr-3 shrink-0" />
                  <span className="whitespace-pre-line leading-tight">
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-6 border-t border-blue-800">
        <div className="text-xs text-blue-200 mb-2">
          Ringkasan Hari Ini
          <br />
          <div className="flex justify-between mt-1">
            <span>Siswa Aktif SR</span>
            <span className="font-bold">48.352</span>
          </div>
          <div className="flex justify-between mt-1">
            <span>Tingkat Retensi</span>
            <span className="font-bold">94,2%</span>
          </div>
        </div>

        <div className="mt-6 mb-2 text-xs text-blue-200">Mode View</div>
        <select className="w-full bg-primary border border-blue-700 rounded p-2 text-sm text-white mb-6 focus:outline-none focus:ring-1 focus:ring-blue-400">
          <option>Nasional</option>
          <option>Provinsi</option>
        </select>

        <div className="text-xs text-blue-300">
          <p>Data terakhir diperbarui</p>
          <p className="font-medium text-white mb-3">20 Mei 2025 10:30 WIB</p>
          <button className="flex items-center text-white border border-blue-700 rounded px-3 py-1.5 hover:bg-secondary transition-colors w-full justify-center">
            <RefreshCw className="w-3 h-3 mr-2" /> Perbarui Data
          </button>
        </div>
      </div>
    </div>
  );
}
