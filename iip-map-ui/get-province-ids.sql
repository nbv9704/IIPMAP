-- ============================================
-- GET PROVINCE IDs FOR MAPPING
-- ============================================
-- Run this query to get Location IDs for province mapping

SELECT 
    Id,
    Name,
    Code,
    Type
FROM Location
WHERE IsActive = 1
ORDER BY Name;

-- Expected output format:
-- Id (Guid) | Name (nvarchar) | Code (varchar) | Type (int)
-- Use the Id and Name columns to populate provinceMapping.ts
