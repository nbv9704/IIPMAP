// ============================================
// FILTER OPTIONS
// ============================================

// ========== Area Options (Hecta - phù hợp với KCN/CCN) ==========
export const AREA_OPTIONS = [
  "Quy mô", // Reset option
  "< 50 ha",
  "50 - 100 ha",
  "100 - 200 ha",
  "200 - 500 ha",
  "500 - 1.000 ha",
  "> 1.000 ha",
]

// ========== Price Options (USD/m²/năm) ==========
// Note: Database stores prices in USD (not VND)
// Typical range: $40-270/m²/năm for industrial zones
export const PRICE_OPTIONS = [
  "Giá thuê", // Reset option
  "< $60/m²/năm",
  "$60 - $80/m²/năm",
  "$80 - $100/m²/năm",
  "$100 - $120/m²/năm",
  "$120 - $150/m²/năm",
  "$150 - $200/m²/năm",
  "$200 - $270/m²/năm",
  "> $270/m²/năm",
]
