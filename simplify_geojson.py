import json
from shapely.geometry import shape, mapping
from shapely.ops import unary_union

in_path = "public/data/provinsi.geojson"
out_path = "public/data/provinsi-simplified.geojson"

print("Loading", in_path)
with open(in_path, "r", encoding="utf-8") as f:
    data = json.load(f)

def round_coords(coords, precision=6):
    if isinstance(coords, (list, tuple)):
        if len(coords) == 2 and all(isinstance(c, (int, float)) for c in coords):
            return [round(coords[0], precision), round(coords[1], precision)]
        return [round_coords(c, precision) for c in coords]
    return coords

features = []
simp_count = 0

def count_coords(c):
    if isinstance(c, list):
        return sum(count_coords(x) for x in c)
    return 1

for feature in data["features"]:
    geom = shape(feature["geometry"])
    simplified = geom.simplify(0.01, preserve_topology=True)
    geom_json = mapping(simplified)
    rounded = {
        "type": geom_json["type"],
        "coordinates": round_coords(geom_json["coordinates"]),
    }
    features.append({
        "type": "Feature",
        "geometry": rounded,
        "properties": feature["properties"],
    })
    simp_count += count_coords(rounded["coordinates"])

out = {"type": "FeatureCollection", "features": features}
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, separators=(",", ":"))

print("Wrote", out_path)
print("Features", len(features))
print("Simplified coords", simp_count)
