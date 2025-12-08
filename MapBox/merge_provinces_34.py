#!/usr/bin/env python3
"""Merge Vietnam provinces into 34 regions as provided by user."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Dict, List

from shapely.geometry import shape, mapping
from shapely.ops import unary_union

SRC = Path("vn_provinces.geojson")
OUT = Path("vn_provinces_34.geojson")

GROUPS: Dict[str, List[str]] = {
    "TP Hà Nội": ["HàNội"],
    "TP Huế": ["ThừaThiênHuế"],
    "Quảng Ninh": ["QuảngNinh"],
    "Cao Bằng": ["CaoBằng"],
    "Lạng Sơn": ["LạngSơn"],
    "Lai Châu": ["LaiChâu"],
    "Điện Biên": ["ĐiệnBiên"],
    "Sơn La": ["SơnLa"],
    "Thanh Hóa": ["ThanhHóa"],
    "Nghệ An": ["NghệAn"],
    "Hà Tĩnh": ["HàTĩnh"],
    "Tuyên Quang": ["TuyênQuang", "HàGiang"],
    "Lào Cai": ["LàoCai", "YênBái"],
    "Thái Nguyên": ["TháiNguyên", "BắcKạn"],
    "Phú Thọ": ["PhúThọ", "HoàBình", "VĩnhPhúc"],
    "Bắc Ninh": ["BắcNinh", "BắcGiang"],
    "Hưng Yên": ["HưngYên", "TháiBình"],
    "TP Hải Phòng": ["HảiPhòng", "HảiDương"],
    "Ninh Bình": ["NinhBình", "HàNam", "NamĐịnh"],
    "Quảng Trị": ["QuảngTrị", "QuảngBình"],
    "TP Đà Nẵng": ["ĐàNẵng", "QuảngNam"],
    "Quảng Ngãi": ["QuảngNgãi", "KonTum"],
    "Gia Lai": ["GiaLai", "BìnhĐịnh"],
    "Khánh Hòa": ["KhánhHòa", "NinhThuận"],
    "Lâm Đồng": ["LâmĐồng", "ĐắkNông", "BìnhThuận"],
    "Đắk Lắk": ["ĐắkLắk", "PhúYên"],
    "TPHCM": ["HồChíMinh", "BàRịa-VũngTàu", "BìnhDương"],
    "Đồng Nai": ["ĐồngNai", "BìnhPhước"],
    "Tây Ninh": ["TâyNinh", "LongAn"],
    "TP Cần Thơ": ["CầnThơ", "SócTrăng", "HậuGiang"],
    "Vĩnh Long": ["VĩnhLong", "BếnTre", "TràVinh"],
    "Đồng Tháp": ["ĐồngTháp", "TiềnGiang"],
    "Cà Mau": ["CàMau", "BạcLiêu"],
    "An Giang": ["AnGiang", "KiênGiang"],
}


def main() -> None:
    with SRC.open("r", encoding="utf-8") as f:
        data = json.load(f)
    features = data["features"]
    lookup = {feat["properties"]["NAME_1"]: feat for feat in features}

    merged_features = []
    for display_name, members in GROUPS.items():
        geoms = []
        props_sample = None
        for name in members:
            feat = lookup.get(name)
            if not feat:
                raise SystemExit(f"Không tìm thấy tỉnh: {name}")
            geoms.append(shape(feat["geometry"]))
            props_sample = feat["properties"]
        geom_merged = unary_union(geoms)
        merged_features.append(
            {
                "type": "Feature",
                "geometry": mapping(geom_merged),
                "properties": {
                    "name": display_name,
                    "members": members,
                },
            }
        )

    out = {"type": "FeatureCollection", "features": merged_features}
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Merged {len(GROUPS)} regions → {OUT}")


if __name__ == "__main__":
    main()
