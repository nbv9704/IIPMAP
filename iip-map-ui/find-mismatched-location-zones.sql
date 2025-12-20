-- ============================================
-- FIND ZONES WITH MISMATCHED LOCATION DATA
-- ============================================
-- This query identifies zones where the LocationId doesn't match
-- the province name mentioned in the address

-- Step 1: Get all zones with their location info
SELECT 
    ia.Id AS ZoneId,
    ia.Code AS ZoneCode,
    iat.Name AS ZoneName,
    ia.AddressDetail,
    ia.LocationId,
    l.Name AS AssignedLocationName,
    l.Code AS AssignedLocationCode,
    -- Check if address contains different province names
    CASE 
        WHEN ia.AddressDetail LIKE '%Kiên Giang%' AND l.Name NOT LIKE '%Kiên Giang%' THEN 'MISMATCH: Address says Kiên Giang'
        WHEN ia.AddressDetail LIKE '%An Giang%' AND l.Name NOT LIKE '%An Giang%' THEN 'MISMATCH: Address says An Giang'
        WHEN ia.AddressDetail LIKE '%Bà Rịa%' AND l.Name NOT LIKE '%Bà Rịa%' THEN 'MISMATCH: Address says Bà Rịa - Vũng Tàu'
        WHEN ia.AddressDetail LIKE '%Vũng Tàu%' AND l.Name NOT LIKE '%Vũng Tàu%' THEN 'MISMATCH: Address says Bà Rịa - Vũng Tàu'
        WHEN ia.AddressDetail LIKE '%Hà Nội%' AND l.Name NOT LIKE '%Hà Nội%' THEN 'MISMATCH: Address says Hà Nội'
        WHEN ia.AddressDetail LIKE '%Hồ Chí Minh%' AND l.Name NOT LIKE '%Hồ Chí Minh%' THEN 'MISMATCH: Address says TP HCM'
        WHEN ia.AddressDetail LIKE '%Đà Nẵng%' AND l.Name NOT LIKE '%Đà Nẵng%' THEN 'MISMATCH: Address says Đà Nẵng'
        WHEN ia.AddressDetail LIKE '%Cần Thơ%' AND l.Name NOT LIKE '%Cần Thơ%' THEN 'MISMATCH: Address says Cần Thơ'
        ELSE 'OK'
    END AS MismatchStatus
FROM Industrial_Area ia
LEFT JOIN Industrial_Area_Translation iat ON ia.Id = iat.IndustrialAreaId
LEFT JOIN Location l ON ia.LocationId = l.Id
WHERE 
    -- Only check zones with addresses
    ia.AddressDetail IS NOT NULL
    AND ia.AddressDetail != ''
ORDER BY 
    CASE 
        WHEN ia.AddressDetail LIKE '%Kiên Giang%' AND l.Name NOT LIKE '%Kiên Giang%' THEN 1
        WHEN ia.AddressDetail LIKE '%An Giang%' AND l.Name NOT LIKE '%An Giang%' THEN 1
        ELSE 2
    END,
    l.Name;

-- ============================================
-- SPECIFIC: Find "Kiên Giang" zones with wrong LocationId
-- ============================================
SELECT 
    ia.Id AS ZoneId,
    iat.Name AS ZoneName,
    ia.AddressDetail,
    ia.LocationId AS CurrentLocationId,
    l.Name AS CurrentLocationName,
    (SELECT Id FROM Location WHERE Name LIKE '%Kiên Giang%') AS CorrectLocationId,
    (SELECT Name FROM Location WHERE Name LIKE '%Kiên Giang%') AS CorrectLocationName
FROM Industrial_Area ia
LEFT JOIN Industrial_Area_Translation iat ON ia.Id = iat.IndustrialAreaId
LEFT JOIN Location l ON ia.LocationId = l.Id
WHERE 
    ia.AddressDetail LIKE '%Kiên Giang%'
    AND l.Name NOT LIKE '%Kiên Giang%';

-- ============================================
-- SPECIFIC: Find "An Giang" zones with wrong LocationId
-- ============================================
SELECT 
    ia.Id AS ZoneId,
    iat.Name AS ZoneName,
    ia.AddressDetail,
    ia.LocationId AS CurrentLocationId,
    l.Name AS CurrentLocationName,
    (SELECT Id FROM Location WHERE Name LIKE '%An Giang%') AS CorrectLocationId,
    (SELECT Name FROM Location WHERE Name LIKE '%An Giang%') AS CorrectLocationName
FROM Industrial_Area ia
LEFT JOIN Industrial_Area_Translation iat ON ia.Id = iat.IndustrialAreaId
LEFT JOIN Location l ON ia.LocationId = l.Id
WHERE 
    ia.AddressDetail LIKE '%An Giang%'
    AND l.Name NOT LIKE '%An Giang%';

-- ============================================
-- FIX SCRIPT TEMPLATE
-- ============================================
-- After identifying mismatched zones, use this template to fix them:
-- 
-- UPDATE Industrial_Area
-- SET LocationId = '<correct_location_id>'
-- WHERE Id = '<zone_id>';
--
-- Example:
-- UPDATE Industrial_Area
-- SET LocationId = (SELECT Id FROM Location WHERE Name LIKE '%Kiên Giang%')
-- WHERE AddressDetail LIKE '%Kiên Giang%' 
--   AND LocationId = '25730f43-d3f2-11f0-b224-86042f359f9d'; -- An Giang ID

-- ============================================
-- VERIFICATION QUERY
-- ============================================
-- After fixing, verify the changes:
SELECT 
    COUNT(*) AS TotalZones,
    l.Name AS LocationName,
    COUNT(CASE WHEN ia.AddressDetail LIKE '%' + l.Name + '%' THEN 1 END) AS MatchingAddress,
    COUNT(CASE WHEN ia.AddressDetail NOT LIKE '%' + l.Name + '%' THEN 1 END) AS MismatchedAddress
FROM Industrial_Area ia
LEFT JOIN Location l ON ia.LocationId = l.Id
GROUP BY l.Name
ORDER BY MismatchedAddress DESC;
