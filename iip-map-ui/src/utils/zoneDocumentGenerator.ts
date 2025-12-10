// ============================================
// ZONE DOCUMENT GENERATOR
// ============================================
// Utility để generate document/PDF cho zone download

import { Zone } from "@/types/zone.types"
import { LanguageCode } from "@/hooks/useLanguage"

/**
 * Generate document data cho zone
 * Trả về object chứa thông tin để generate PDF/document
 */
export function generateZoneDocument(zone: Zone, lang: LanguageCode = "vi") {
  const documentData = {
    // Metadata
    title: zone.name,
    code: zone.code,
    generatedDate: new Date().toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US"),
    
    // Basic Info
    basicInfo: {
      name: zone.name,
      code: zone.code,
      address: zone.address,
      province: zone.province,
      kind: zone.kind === "KCN" ? "Khu Công Nghiệp" : "Cụm Công Nghiệp",
    },
    
    // Technical Info
    technicalInfo: {
      totalArea: zone.area,
      price: zone.price,
      priceRaw: zone.priceRaw,
      occupancy: `${zone.occupancy}%`,
      landStatus: zone.landStatus,
      timeline: zone.timeline || "N/A",
    },
    
    // Location
    location: {
      coordinates: zone.coordinates,
      lat: zone.coordinates[1],
      lng: zone.coordinates[0],
    },
    
    // Images
    images: [zone.image],
    
    // Additional Info
    updatedAt: zone.updatedAt,
  }
  
  return documentData
}

/**
 * Generate download URL cho zone document
 * Trong production, đây sẽ call API để generate PDF
 * Hiện tại return mock URL
 */
export function getZoneDocumentDownloadUrl(zoneCode: string, lang: LanguageCode = "vi"): string {
  /**
   * TODO: Implement actual PDF generation API
   * Planned endpoint: `/api/zones/${zoneCode}/download?lang=${lang}`
   * For now, returning mock URL for development
   */
  // return `/api/zones/${zoneCode}/download?lang=${lang}`
  
  // Mock URL for now
  return `/documents/zones/${zoneCode}_${lang}.pdf`
}

/**
 * Generate filename cho document
 */
export function getZoneDocumentFilename(zone: Zone, lang: LanguageCode = "vi"): string {
  const sanitizedName = zone.name
    .replace(/[^a-zA-Z0-9\s]/g, "") // Remove special chars
    .replace(/\s+/g, "_") // Replace spaces with underscore
    .toLowerCase()
  
  return `${sanitizedName}_${zone.code}_${lang}.html`
}

/**
 * Trigger download cho zone document
 * Generate HTML file và download trực tiếp
 */
export async function downloadZoneDocument(zone: Zone, lang: LanguageCode = "vi") {
  try {
    // Generate HTML content
    const htmlContent = generateZoneDocumentHTML(zone, lang)
    const filename = getZoneDocumentFilename(zone, lang)
    
    // Create blob from HTML content
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    
    // Create temporary link and trigger download
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    
    // Cleanup
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    
    return { success: true, filename }
  } catch (error) {
    console.error("Error downloading zone document:", error)
    return { success: false, error }
  }
}

/**
 * Generate HTML content cho document preview
 * Có thể dùng để preview trước khi download
 */
export function generateZoneDocumentHTML(zone: Zone, lang: LanguageCode = "vi"): string {
  const doc = generateZoneDocument(zone, lang)
  
  return `
<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <title>${doc.title}</title>
  <style>
    body { font-family: 'Montserrat', Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
    h1 { color: #0051CB; border-bottom: 3px solid #1187f3; padding-bottom: 10px; }
    h2 { color: #2381C1; margin-top: 30px; }
    .info-grid { display: grid; grid-template-columns: 200px 1fr; gap: 10px; margin: 20px 0; }
    .info-label { font-weight: bold; color: #333; }
    .info-value { color: #666; }
    .header { text-align: center; margin-bottom: 40px; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #999; font-size: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>${doc.basicInfo.name}</h1>
    <p>Mã: ${doc.basicInfo.code} | Ngày tạo: ${doc.generatedDate}</p>
  </div>
  
  <h2>Thông Tin Cơ Bản</h2>
  <div class="info-grid">
    <div class="info-label">Tên:</div>
    <div class="info-value">${doc.basicInfo.name}</div>
    
    <div class="info-label">Mã:</div>
    <div class="info-value">${doc.basicInfo.code}</div>
    
    <div class="info-label">Loại:</div>
    <div class="info-value">${doc.basicInfo.kind}</div>
    
    <div class="info-label">Địa chỉ:</div>
    <div class="info-value">${doc.basicInfo.address}</div>
    
    <div class="info-label">Tỉnh/Thành:</div>
    <div class="info-value">${doc.basicInfo.province}</div>
  </div>
  
  <h2>Thông Tin Kỹ Thuật</h2>
  <div class="info-grid">
    <div class="info-label">Diện tích:</div>
    <div class="info-value">${doc.technicalInfo.totalArea}</div>
    
    <div class="info-label">Giá thuê:</div>
    <div class="info-value">${doc.technicalInfo.price}</div>
    
    <div class="info-label">Tỷ lệ lấp đầy:</div>
    <div class="info-value">${doc.technicalInfo.occupancy}</div>
    
    <div class="info-label">Quỹ đất:</div>
    <div class="info-value">${doc.technicalInfo.landStatus}</div>
    
    <div class="info-label">Thời gian:</div>
    <div class="info-value">${doc.technicalInfo.timeline}</div>
  </div>
  
  <h2>Vị Trí</h2>
  <div class="info-grid">
    <div class="info-label">Tọa độ:</div>
    <div class="info-value">Lat: ${doc.location.lat}, Lng: ${doc.location.lng}</div>
  </div>
  
  <div class="footer">
    <p>© IIP Vietnam - Industrial Investment Portal</p>
    <p>Tài liệu này được tạo tự động từ hệ thống</p>
  </div>
</body>
</html>
  `.trim()
}
