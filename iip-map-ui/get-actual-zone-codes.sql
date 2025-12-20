-- Get actual zone codes from database
-- Run this in SQL Server Management Studio or Azure Data Studio

SELECT TOP 10
    Code,
    -- Get name from first translation
    (SELECT TOP 1 Name FROM IndustrialAreaTranslations WHERE IndustrialAreaId = ia.Id) AS Name,
    IsActive,
    ApprovalStatus,
    LocationId
FROM IndustrialAreas ia
WHERE Code IS NOT NULL AND Code != ''
ORDER BY CreationTime DESC;

-- Also check if specific codes exist
SELECT 
    Code,
    (SELECT TOP 1 Name FROM IndustrialAreaTranslations WHERE IndustrialAreaId = ia.Id) AS Name,
    IsActive,
    ApprovalStatus
FROM IndustrialAreas ia
WHERE Code IN (
    'khu-cong-nghiep-tam-thang-da-nang',
    'khu-cong-nghiep-amata-song-khoai',
    'kcn-dong-van-ii',
    'khu-cong-nghiep-vsip-bac-ninh'
);
