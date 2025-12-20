-- Kiểm tra Category.Code trong database
-- Để xem các giá trị thực tế và số lượng zones theo từng category

SELECT 
    c.Id as CategoryId,
    c.Code as CategoryCode,
    c.CategoryType,
    c.IsActive,
    COUNT(ia.Id) as ZoneCount
FROM Categories c
LEFT JOIN IndustrialAreas ia ON ia.CategoryId = c.Id
WHERE c.CategoryType = 1  -- IndustrialZone type
GROUP BY c.Id, c.Code, c.CategoryType, c.IsActive
ORDER BY ZoneCount DESC;

-- Kiểm tra zones có Category null
SELECT 
    COUNT(*) as ZonesWithoutCategory
FROM IndustrialAreas
WHERE CategoryId IS NULL;

-- Xem sample zones với category
SELECT TOP 10
    ia.Id,
    ia.Code as ZoneCode,
    c.Code as CategoryCode,
    c.Id as CategoryId
FROM IndustrialAreas ia
LEFT JOIN Categories c ON ia.CategoryId = c.Id
ORDER BY ia.CreationTime DESC;
