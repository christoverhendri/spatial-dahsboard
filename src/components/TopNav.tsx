import { Bell, Calendar, User } from "lucide-react";

export default function TopNav({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
      <div>
        <h2 className="text-xl font-bold text-gray-800">{title}</h2>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center bg-white border border-gray-200 rounded-lg px-4 py-2">
          <span className="text-sm font-medium text-gray-700 mr-2">Mei 2025</span>
          <Calendar className="w-4 h-4 text-gray-400" />
        </div>

        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center pl-6 border-l border-gray-200">
          <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center mr-3">
            <User className="w-5 h-5 text-gray-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">Bappenas</p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
