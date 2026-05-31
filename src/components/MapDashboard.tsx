"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, GeoJSON, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { fetchProvinceData, ProvinceData } from "@/lib/dataUtils";
import L from "leaflet";

interface MapDashboardProps {
  activeFilter?: string;
  onRegionClick?: (regionName: string, data: any) => void;
}

export default function MapDashboard({ activeFilter = "Kepadatan ATS", onRegionClick }: MapDashboardProps) {
  const [geoData, setGeoData] = useState<any>(null);
  const [provData, setProvData] = useState<ProvinceData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fix leafet icon issue in Next.js
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const geoRes = await fetch("/data/provinsi.geojson");
        if (!geoRes.ok) {
          throw new Error(`GeoJSON fetch failed: ${geoRes.status} ${geoRes.statusText}`);
        }
        const geo = await geoRes.json();
        
        const data = await fetchProvinceData();
        
        setGeoData(geo);
        setProvData(data);
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : String(error);
        console.error("Error loading map data:", errorMsg);
        setError(`Failed to load map data: ${errorMsg}`);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const getProvinceData = (provName: string) => {
    return provData.find(
      (p) => p.Provinsi.toLowerCase() === provName.toLowerCase()
    );
  };

  const style = (feature: any) => {
    const data = getProvinceData(feature.properties.WADMPR); // Assumes WADMPR is province name
    let fillColor = "#E8F4FD"; // Default

    if (data) {
      if (activeFilter === "Kemiskinan") {
        const kemiskinan = data.KEMISKINAN || 0;
        if (kemiskinan > 15) fillColor = "#C0392B"; // High poverty -> Red
        else if (kemiskinan > 10) fillColor = "#D35400";
        else if (kemiskinan > 5) fillColor = "#F39C12";
        else fillColor = "#F1C40F"; // Low poverty
      } else {
        // Default (Kepadatan ATS) - using MURID as proxy
        const totalMurid = (data.MURID_SD || 0) + (data.MURID_SMP || 0) + (data.MURID_SMA || 0);
        if (totalMurid > 2000000) fillColor = "#1B4F72";
        else if (totalMurid > 1000000) fillColor = "#2E86C1";
        else if (totalMurid > 500000) fillColor = "#3498DB";
        else fillColor = "#85C1E9";
      }
    }

    return {
      fillColor,
      weight: 1,
      opacity: 1,
      color: "white",
      dashArray: "3",
      fillOpacity: 0.8,
    };
  };

  if (error) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-red-50 p-6">
        <div className="text-center">
          <div className="text-red-600 font-bold mb-2">Data Loading Error</div>
          <div className="text-red-500 text-sm mb-2">{error}</div>
          <div className="text-gray-500 text-xs">Check browser console for details</div>
        </div>
      </div>
    );
  }

  if (!geoData || loading) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <MapContainer
      center={[-0.7893, 113.9213]}
      zoom={5}
      style={{ height: "100%", width: "100%", background: "#f8fafc" }}
      zoomControl={false}
      attributionControl={false}
    >
      <GeoJSON
        data={geoData}
        style={style}
        onEachFeature={(feature, layer) => {
          const provName = feature.properties.WADMPR || feature.properties.Propinsi || "Unknown";
          const data = getProvinceData(provName);
          
          let tooltipContent = `<b>${provName}</b>`;
          if (data) {
            if (activeFilter === "Kemiskinan") {
               tooltipContent += `<br/>Tingkat Kemiskinan: ${data.KEMISKINAN}%`;
            } else {
               const totalMurid = ((data.MURID_SD || 0) + (data.MURID_SMP || 0) + (data.MURID_SMA || 0));
               tooltipContent += `<br/>Anak Terlayani: ${totalMurid.toLocaleString("id-ID")}`;
            }
          }
          
          layer.bindTooltip(tooltipContent, { sticky: true });
          
          if (onRegionClick) {
            layer.on({
              click: () => onRegionClick(provName, data)
            });
          }
        }}
      />
    </MapContainer>
  );
}
