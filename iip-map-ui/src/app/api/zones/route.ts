import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import {
  transformGeoJSONCollection,
  filterByProvince,
  filterByKind,
  searchZones,
  sortZones,
} from "@/utils/zoneTransform"
import { IndustrialZoneGeoJSON } from "@/types/zone.types"

export async function GET(request: NextRequest) {
  try {
    // Đọc file GeoJSON
    const filePath = path.join(process.cwd(), "public", "data", "industrial_zones.geojson")
    const fileContent = fs.readFileSync(filePath, "utf-8")
    const geojson: { features: IndustrialZoneGeoJSON[] } = JSON.parse(fileContent)

    // Transform data
    let zones = transformGeoJSONCollection(geojson)

    // Lấy query parameters
    const searchParams = request.nextUrl.searchParams
    const province = searchParams.get("province") || ""
    const kind = searchParams.get("kind") as "KCN" | "CCN" | "ALL" || "ALL"
    const keyword = searchParams.get("keyword") || ""
    const sortBy = searchParams.get("sortBy") as "name" | "price" | "area" | "occupancy" || "name"
    const order = searchParams.get("order") as "asc" | "desc" || "asc"
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "20")

    // Apply filters
    if (province) {
      zones = filterByProvince(zones, province)
    }

    if (kind !== "ALL") {
      zones = filterByKind(zones, kind)
    }

    if (keyword) {
      zones = searchZones(zones, keyword)
    }

    // Sort
    zones = sortZones(zones, sortBy, order)

    // Pagination
    const total = zones.length
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedZones = zones.slice(startIndex, endIndex)

    return NextResponse.json({
      zones: paginatedZones,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    })
  } catch (error) {
    console.error("Error loading zones:", error)
    return NextResponse.json(
      { error: "Failed to load zones data" },
      { status: 500 }
    )
  }
}
