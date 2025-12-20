-- Kiểm tra số lượng zones theo ApprovalStatus và IsActive

-- 1. Tổng số zones trong database
SELECT 
    'Total Zones' as Category,
    COUNT(*) as Count
FROM IndustrialAreas;

-- 2. Phân loại theo ApprovalStatus
SELECT 
    CASE 
        WHEN ApprovalStatus = 0 THEN 'Draft (0)'
        WHEN ApprovalStatus = 1 THEN 'Pending (1)'
        WHEN ApprovalStatus = 2 THEN 'Approved (2)'
        WHEN ApprovalStatus = 3 THEN 'Rejected (3)'
        ELSE CONCAT('Unknown (', ApprovalStatus, ')')
    END as ApprovalStatus,
    COUNT(*) as Count
FROM IndustrialAreas
GROUP BY ApprovalStatus
ORDER BY ApprovalStatus;

-- 3. Phân loại theo IsActive
SELECT 
    CASE 
        WHEN IsActive = 1 THEN 'Active (true)'
        WHEN IsActive = 0 THEN 'Inactive (false)'
        ELSE 'NULL'
    END as IsActive,
    COUNT(*) as Count
FROM IndustrialAreas
GROUP BY IsActive;

-- 4. Zones thỏa điều kiện public (Approved AND Active)
SELECT 
    'Approved AND Active' as Category,
    COUNT(*) as Count
FROM IndustrialAreas
WHERE ApprovalStatus = 2 AND IsActive = 1;

-- 5. Chi tiết 10 zones đầu tiên thỏa điều kiện
SELECT 
    Id,
    Code,
    ApprovalStatus,
    IsActive,
    CreationTime
FROM IndustrialAreas
WHERE ApprovalStatus = 2 AND IsActive = 1
ORDER BY CreationTime DESC
LIMIT 10;

-- 6. Nếu muốn xem tất cả zones (không filter)
SELECT 
    'All Zones (No Filter)' as Category,
    COUNT(*) as Count
FROM IndustrialAreas;
