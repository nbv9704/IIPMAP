-- ============================================
-- CHECK ZONES DATABASE
-- ============================================
-- Run this in your database to verify zones data

-- 1. Check total zones count
SELECT COUNT(*) as TotalZones
FROM IndustrialAreas;

-- 2. Check active and approved zones
SELECT COUNT(*) as ActiveApprovedZones
FROM IndustrialAreas
WHERE IsActive = 1
  AND ApprovalStatus = 1
  AND IsDeleted = 0;

-- 3. Check zones by status
SELECT 
    Status,
    COUNT(*) as Count,
    CASE 
        WHEN Status = 0 THEN 'Draft'
        WHEN Status = 1 THEN 'Active'
        WHEN Status = 2 THEN 'Inactive'
        ELSE 'Unknown'
    END as StatusName
FROM IndustrialAreas
WHERE IsDeleted = 0
GROUP BY Status;

-- 4. Check zones by approval status
SELECT 
    ApprovalStatus,
    COUNT(*) as Count,
    CASE 
        WHEN ApprovalStatus = 0 THEN 'Pending'
        WHEN ApprovalStatus = 1 THEN 'Approved'
        WHEN ApprovalStatus = 2 THEN 'Rejected'
        ELSE 'Unknown'
    END as ApprovalStatusName
FROM IndustrialAreas
WHERE IsDeleted = 0
GROUP BY ApprovalStatus;

-- 5. Check zones with coordinates
SELECT COUNT(*) as ZonesWithCoordinates
FROM IndustrialAreas
WHERE Latitude IS NOT NULL
  AND Longitude IS NOT NULL
  AND Latitude != 0
  AND Longitude != 0
  AND IsDeleted = 0;

-- 6. Check zones with translations
SELECT 
    ia.Code,
    ia.IsActive,
    ia.ApprovalStatus,
    ia.TotalArea,
    ia.Latitude,
    ia.Longitude,
    COUNT(iat.Id) as TranslationCount
FROM IndustrialAreas ia
LEFT JOIN IndustrialAreaTranslations iat ON ia.Id = iat.IndustrialAreaId
WHERE ia.IsDeleted = 0
GROUP BY ia.Id, ia.Code, ia.IsActive, ia.ApprovalStatus, ia.TotalArea, ia.Latitude, ia.Longitude
HAVING COUNT(iat.Id) = 0;

-- 7. Sample of zones that should be returned by API
SELECT TOP 5
    Id,
    Code,
    IsActive,
    Status,
    ApprovalStatus,
    TotalArea,
    OccupiedArea,
    VacantArea,
    LandLeasePrice,
    Latitude,
    Longitude,
    CreationTime
FROM IndustrialAreas
WHERE IsActive = 1
  AND ApprovalStatus = 1
  AND IsDeleted = 0
ORDER BY CreationTime DESC;

-- 8. Check if zones need to be activated/approved
SELECT 
    Code,
    IsActive,
    ApprovalStatus,
    Status,
    CASE 
        WHEN IsActive = 0 THEN 'Need to set IsActive = 1'
        WHEN ApprovalStatus != 1 THEN 'Need to set ApprovalStatus = 1'
        WHEN Status != 1 THEN 'Need to set Status = 1'
        ELSE 'OK'
    END as Action
FROM IndustrialAreas
WHERE IsDeleted = 0
  AND (IsActive = 0 OR ApprovalStatus != 1 OR Status != 1)
LIMIT 10;

-- 9. Update zones to be active and approved (if needed)
-- UNCOMMENT AND RUN IF ZONES NEED TO BE ACTIVATED
/*
UPDATE IndustrialAreas
SET IsActive = 1,
    ApprovalStatus = 1,
    Status = 1
WHERE IsDeleted = 0
  AND (IsActive = 0 OR ApprovalStatus != 1 OR Status != 1);
*/

-- 10. Check zones by province
SELECT 
    LocationName as Province,
    COUNT(*) as ZoneCount
FROM IndustrialAreas
WHERE IsActive = 1
  AND ApprovalStatus = 1
  AND IsDeleted = 0
GROUP BY LocationName
ORDER BY ZoneCount DESC;
