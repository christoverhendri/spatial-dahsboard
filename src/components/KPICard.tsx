import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  iconBgColor?: string;
  iconColor?: string;
}

export default function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendUp,
  iconBgColor = "bg-blue-100",
  iconColor = "text-blue-600",
}: KPICardProps) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100">
      <div className="flex items-start">
        <div className={`p-3 rounded-lg ${iconBgColor} mr-4`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <div className="flex items-end gap-2">
            <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
            {subtitle && <span className="text-sm text-gray-500 mb-1">{subtitle}</span>}
          </div>
          {trend && (
            <p className={`text-xs mt-2 font-medium flex items-center ${trendUp ? "text-green-600" : "text-red-500"}`}>
              {trendUp ? "↑" : "↓"} {trend}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
