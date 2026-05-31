import json
import os
import shapefile

base_dir = os.path.dirname(__file__)
shp_dir = os.path.join(base_dir, "batas provinsi indonesia")
shp_path = os.path.join(shp_dir, "LapakGIS_Batas_Provinsi_2024.shp")
out_path = os.path.join(base_dir, "public", "data", "provinsi.geojson")

print("Reading shapefile:", shp_path)
reader = shapefile.Reader(shp_path)
field_names = [field[0] for field in reader.fields[1:]]

features = []
for sr in reader.iterShapeRecords():
    geom = sr.shape.__geo_interface__
    props = dict(zip(field_names, sr.record))
    features.append({
        "type": "Feature",
        "geometry": geom,
        "properties": props,
    })

geojson = {"type": "FeatureCollection", "features": features}
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(geojson, f, ensure_ascii=False)

print("Wrote GeoJSON to", out_path)
print("Features:", len(features))
