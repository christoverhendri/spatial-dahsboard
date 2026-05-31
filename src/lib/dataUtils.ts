import Papa from "papaparse";

export interface ProvinceData {
  Provinsi: string;
  APS_7_12: number;
  APS_13_15: number;
  APS_16_18: number;
  Y_SD: number;
  Y_SMP: number;
  Y_SMA: number;
  MURID_SD: number;
  MURID_SMP: number;
  MURID_SMA: number;
  TPT: number;
  RLS: number;
  KEMISKINAN: number;
}

export const fetchProvinceData = async (): Promise<ProvinceData[]> => {
  const response = await fetch("/data/master_spatial_legacy.csv");
  const csvText = await response.text();

  return new Promise((resolve, reject) => {
    Papa.parse<ProvinceData>(csvText, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        resolve(results.data);
      },
      error: (error: any) => {
        reject(error);
      },
    });
  });
};
