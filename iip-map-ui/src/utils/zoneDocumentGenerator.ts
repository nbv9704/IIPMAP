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
    
    // Status Info (NEW)
    statusInfo: {
      isActive: zone.isActive !== undefined ? (zone.isActive ? "Đang hoạt động" : "Ngừng hoạt động") : "N/A",
      approvalStatus: zone.approvalStatus === 1 ? "Đã xác thực" : zone.approvalStatus === 0 ? "Chờ xác thực" : "Chưa xác thực",
      views: zone.views !== undefined ? zone.views.toLocaleString() : "N/A",
    },
    
    // Timeline Info (NEW)
    timelineInfo: {
      establishedDate: zone.establishedDate ? new Date(zone.establishedDate).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US") : "N/A",
      operationStartDate: zone.operationStartDate ? new Date(zone.operationStartDate).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US") : "N/A",
    },
    
    // Contact Info (NEW)
    contactInfo: {
      investorName: zone.investorName || "N/A",
      managementUnit: zone.managementUnit || "N/A",
      contactPhone: zone.contactPhone || "N/A",
      contactEmail: zone.contactEmail || "N/A",
      website: zone.website || "N/A",
    },
    
    // Location
    location: {
      coordinates: zone.coordinates,
      lat: zone.coordinates[1],
      lng: zone.coordinates[0],
    },
    
    // Images
    images: [zone.image],
    
    // Content (NEW - HTML content)
    content: zone.content || null,
    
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
 * Format: {CODE}_{LANG}.html (e.g. PHU_CAT_vi.html)
 */
export function getZoneDocumentFilename(zone: Zone, lang: LanguageCode = "vi"): string {
  return `${zone.code}_${lang}.html`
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
    body { font-family: 'Montserrat', Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; background: #f9f9f9; }
    .document-container { background: white; padding: 40px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    h1 { color: #0051CB; border-bottom: 3px solid #1187f3; padding-bottom: 10px; margin-bottom: 10px; }
    h2 { color: #2381C1; margin-top: 30px; margin-bottom: 15px; border-left: 4px solid #1187f3; padding-left: 12px; }
    .info-grid { display: grid; grid-template-columns: 200px 1fr; gap: 10px; margin: 20px 0; }
    .info-label { font-weight: bold; color: #333; }
    .info-value { color: #666; }
    .header { text-align: center; margin-bottom: 40px; }
    .header-meta { color: #666; font-size: 14px; margin-top: 10px; }
    .status-badge { display: inline-block; padding: 4px 12px; border-radius: 4px; font-size: 13px; font-weight: 600; margin-left: 10px; }
    .status-verified { background: #e8f5e9; color: #2e7d32; }
    .status-unverified { background: #fff3e0; color: #e65100; }
    .status-active { background: #e3f2fd; color: #1565c0; }
    .status-inactive { background: #ffebee; color: #c62828; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #999; font-size: 12px; }
    .content-section { margin: 20px 0; padding: 15px; background: #f5f5f5; border-radius: 4px; }
    .content-section p { margin: 8px 0; line-height: 1.6; }
    .contact-link { color: #1187f3; text-decoration: none; }
    .contact-link:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <div class="document-container">
    <div class="header">
      <h1>${doc.basicInfo.name}</h1>
      <div class="header-meta">
        <strong>Mã:</strong> ${doc.basicInfo.code} | <strong>Ngày tạo:</strong> ${doc.generatedDate}
      </div>
    </div>
    
    <h2>Trạng Thái</h2>
    <div class="info-grid">
      <div class="info-label">Xác thực:</div>
      <div class="info-value">
        <span class="status-badge ${doc.statusInfo.approvalStatus === 'Đã xác thực' ? 'status-verified' : 'status-unverified'}">
          ${doc.statusInfo.approvalStatus}
        </span>
      </div>
      
      <div class="info-label">Hoạt động:</div>
      <div class="info-value">
        <span class="status-badge ${doc.statusInfo.isActive === 'Đang hoạt động' ? 'status-active' : 'status-inactive'}">
          ${doc.statusInfo.isActive}
        </span>
      </div>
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
    </div>
    
    <h2>Thời Gian</h2>
    <div class="info-grid">
      <div class="info-label">Ngày thành lập:</div>
      <div class="info-value">${doc.timelineInfo.establishedDate}</div>
      
      <div class="info-label">Ngày vận hành:</div>
      <div class="info-value">${doc.timelineInfo.operationStartDate}</div>
      
      ${doc.technicalInfo.timeline !== 'N/A' ? `
      <div class="info-label">Thời gian hoạt động:</div>
      <div class="info-value">${doc.technicalInfo.timeline}</div>
      ` : ''}
    </div>
    
    <h2>Thông Tin Liên Hệ</h2>
    <div class="info-grid">
      <div class="info-label">Nhà đầu tư:</div>
      <div class="info-value">${doc.contactInfo.investorName}</div>
      
      <div class="info-label">Đơn vị quản lý:</div>
      <div class="info-value">${doc.contactInfo.managementUnit}</div>
      
      <div class="info-label">Điện thoại:</div>
      <div class="info-value">
        ${doc.contactInfo.contactPhone !== 'N/A' ? `<a href="tel:${doc.contactInfo.contactPhone}" class="contact-link">${doc.contactInfo.contactPhone}</a>` : 'N/A'}
      </div>
      
      <div class="info-label">Email:</div>
      <div class="info-value">
        ${doc.contactInfo.contactEmail !== 'N/A' ? `<a href="mailto:${doc.contactInfo.contactEmail}" class="contact-link">${doc.contactInfo.contactEmail}</a>` : 'N/A'}
      </div>
      
      <div class="info-label">Website:</div>
      <div class="info-value">
        ${doc.contactInfo.website !== 'N/A' ? `<a href="${doc.contactInfo.website}" target="_blank" class="contact-link">${doc.contactInfo.website}</a>` : 'N/A'}
      </div>
    </div>
    
    <h2>Vị Trí</h2>
    <div class="info-grid">
      <div class="info-label">Tọa độ:</div>
      <div class="info-value">Lat: ${doc.location.lat}, Lng: ${doc.location.lng}</div>
    </div>
    
    ${doc.content ? `
    <h2>Mô Tả Chi Tiết</h2>
    <div class="content-section">
      ${doc.content}
    </div>
    ` : ''}
    
    <div class="footer">
      <p><strong>© IIP Vietnam - Industrial Investment Portal</strong></p>
      <p>Tài liệu này được tạo tự động từ hệ thống</p>
      <p>Thông tin có thể thay đổi, vui lòng liên hệ để cập nhật mới nhất</p>
    </div>
  </div>
</body>
</html>
  `.trim()
}
