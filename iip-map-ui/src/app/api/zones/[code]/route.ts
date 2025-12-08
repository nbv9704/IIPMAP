import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import { transformGeoJSONToZone } from "@/utils/zoneTransform"
import { IndustrialZoneGeoJSON } from "@/types/zone.types"

export async function GET(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const { code } = params

    // Đọc file GeoJSON
    const filePath = path.join(process.cwd(), "public", "data", "industrial_zones.geojson")
    const fileContent = fs.readFileSync(filePath, "utf-8")
    const geojson: { features: IndustrialZoneGeoJSON[] } = JSON.parse(fileContent)

    // Tìm zone theo code
    const feature = geojson.features.find(
      (f) => f.properties.code === code
    )

    if (!feature) {
      return NextResponse.json(
        { error: "Zone not found" },
        { status: 404 }
      )
    }

    // Transform data
    const zone = transformGeoJSONToZone(feature)

    return NextResponse.json({ zone })
  } catch (error) {
    console.error("Error loading zone detail:", error)
    return NextResponse.json(
      { error: "Failed to load zone data" },
      { status: 500 }
    )
  }
}
