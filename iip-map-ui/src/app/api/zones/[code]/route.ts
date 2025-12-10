import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import { transformGeoJSONToZone } from "@/utils/zoneTransform"
import { IndustrialZoneGeoJSON } from "@/types/zone.types"

export const dynamic = 'force-dynamic'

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
    const feature = geojson.features.find((f) => f.properties.code === code)

    if (!feature) {
      return NextResponse.json({ zone: null }, { status: 404 })
    }

    // Transform zone
    let zone = transformGeoJSONToZone(feature)

    // Add mock data for new fields (for testing)
    const mockIndex = Math.abs(code.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % 5
    zone = {
      ...zone,
      isActive: mockIndex % 3 !== 0,
      approvalStatus: mockIndex % 3,
      establishedDate: new Date(2015 + mockIndex, mockIndex % 12, 1).toISOString(),
      operationStartDate: new Date(2016 + mockIndex, mockIndex % 12, 1).toISOString(),
      investorName: `Công ty TNHH Đầu tư ${zone.name.split(' ')[0]}`,
      managementUnit: `Ban Quản lý ${zone.name.split(' ').slice(0, 3).join(' ')}`,
      contactPhone: `+84 ${220 + mockIndex} 3${mockIndex}${mockIndex}${mockIndex} ${mockIndex}${mockIndex}${mockIndex}`,
      contactEmail: `contact@${zone.code}.vn`,
      website: `https://www.${zone.code}.vn`,
      views: 1250 + (mockIndex * 347), // Mock view count
      content: `
        <p><strong>Địa chỉ:</strong> ${zone.address}</p>
        <p><strong>Thời gian vận hành:</strong> 2024 - 2074</p>
        <p><strong>Tổng diện tích:</strong> ${zone.area}</p>
        <p><strong>Giá thuê đất:</strong> ${zone.price} (chưa bao gồm VAT)</p>
        
        <h3>Vị trí chiến lược và kết nối vùng</h3>
        <ul>
          <li>Cách trung tâm thành phố khoảng 64km</li>
          <li>Cách sân bay quốc tế khoảng 23km</li>
          <li>Cách cảng biển khoảng 113km</li>
        </ul>
        
        <h3>Cơ sở hạ tầng ${zone.name}</h3>
        
        <h4>Hệ thống cấp điện</h4>
        <p>Hệ thống điện được đấu nối với lưới điện khu vực, lắp đặt trạm biến áp và mạng lưới phân phối trung, hạ áp để cấp điện ổn định cho sản xuất.</p>
        
        <h4>Hệ thống cấp nước</h4>
        <p>Hệ thống cấp nước sạch được đầu tư để đảm bảo đủ nước cho sinh hoạt và nhu cầu sản xuất của các nhà máy trong cụm.</p>
        
        <h4>Hệ thống xử lý nước thải</h4>
        <p>Xây dựng hệ thống xử lý nước thải tập trung, đảm bảo toàn bộ nước thải được xử lý đạt chuẩn môi trường theo Quy chuẩn Việt Nam.</p>
        
        <h4>Hệ thống viễn thông</h4>
        <p>Lắp đặt hệ thống thông tin liên lạc và cáp quang ngầm để cung cấp Internet tốc độ cao và các dịch vụ viễn thông thiết yếu khác.</p>
        
        <h3>Ngành nghề thu hút đầu tư</h3>
        <ul>
          <li>Sản xuất đồ nội thất</li>
          <li>Sản xuất linh kiện phục vụ công nghiệp lắp ráp, phụ tùng điện, điện tử</li>
          <li>Sản xuất thiết bị cơ khí</li>
          <li>Chế biến nông sản</li>
          <li>Chế biến lâm sản</li>
          <li>Hàng thủ công mỹ nghệ</li>
        </ul>
        
        <h3>Ưu đãi đầu tư</h3>
        <p><strong>Theo quy định của pháp luật</strong></p>
        <ul>
          <li>Mật độ xây dựng: 60%</li>
          <li>Tầng cao tối đa: 3 tầng</li>
          <li>Hệ số sử dụng đất: 1,8 lần</li>
        </ul>
        
        <h3>Đơn giá thuê đất và các chi phí</h3>
        <ul>
          <li>Giá thuê cơ sở hạ tầng: ${zone.price} (chưa bao gồm VAT)</li>
          <li>Phí quản lý, bảo dưỡng hạ tầng: 0,5 USD/m²/năm (chưa bao gồm VAT)</li>
          <li>Phí xử lý nước thải: Theo quy định của nhà cung cấp</li>
          <li>Đơn giá nước sạch: Theo quy định của nhà cung cấp</li>
          <li>Đơn giá điện: Theo quy định của EVN</li>
        </ul>
        
        <h3>Liên hệ</h3>
        <p>Quý đối tác có nhu cầu thuê đất mở nhà máy sản xuất tại ${zone.name} vui lòng liên hệ đến <strong>Hotline: 1900.888.858</strong> hoặc <strong>Email: info@iipvietnam.com</strong></p>
      `,
    }

    return NextResponse.json({ zone })
  } catch (error) {
    console.error("Error loading zone detail:", error)
    return NextResponse.json(
      { error: "Failed to load zone data" },
      { status: 500 }
    )
  }
}
