-- ============================================
-- SQL Script to Check News Database
-- ============================================
-- Run these queries in MySQL to verify news data

-- 1. Check Languages
SELECT 
    Id,
    Code,
    Name,
    IsActive
FROM Languages
ORDER BY Code;

-- 2. Check Categories (News Type)
SELECT 
    Id,
    Code,
    CategoryType,
    IsActive,
    SortOrder,
    ParentId
FROM Categories
WHERE CategoryType = 1  -- 1 = News Category
ORDER BY SortOrder;

-- 3. Check News Items
SELECT 
    Id,
    Status,
    ValidFrom,
    ValidTo,
    CategoryId,
    ViewCount,
    ApprovedTime,
    Image,
    CreationTime
FROM NewsItems
ORDER BY CreationTime DESC;

-- 4. Check News with Status Approved
SELECT 
    n.Id,
    n.Status,
    n.ValidFrom,
    n.ValidTo,
    n.CategoryId,
    c.Code as CategoryCode,
    n.ViewCount,
    n.ApprovedTime,
    n.Image
FROM NewsItems n
LEFT JOIN Categories c ON n.CategoryId = c.Id
WHERE n.Status = 1  -- 1 = Approved
ORDER BY n.ApprovedTime DESC;

-- 5. Check News Translations
SELECT 
    nt.Id,
    nt.NewsId,
    nt.LanguageId,
    l.Code as LanguageCode,
    nt.Title,
    nt.Code as Slug,
    LEFT(nt.SubContent, 50) as SubContentPreview,
    LEFT(nt.Content, 50) as ContentPreview
FROM NewsTranslations nt
JOIN Languages l ON nt.LanguageId = l.Id
ORDER BY nt.NewsId, l.Code;

-- 6. Check News with Vietnamese Translation
SELECT 
    n.Id as NewsId,
    n.Status,
    n.ValidFrom,
    n.ValidTo,
    c.Code as CategoryCode,
    nt.Title,
    nt.Code as Slug,
    l.Code as LanguageCode,
    n.ViewCount,
    n.ApprovedTime
FROM NewsItems n
LEFT JOIN Categories c ON n.CategoryId = c.Id
LEFT JOIN NewsTranslations nt ON n.Id = nt.NewsId
LEFT JOIN Languages l ON nt.LanguageId = l.Id
WHERE l.Code = 'vi'
ORDER BY n.ApprovedTime DESC;

-- 7. Check News that SHOULD display (meets all conditions)
SELECT 
    n.Id as NewsId,
    n.Status,
    n.ValidFrom,
    n.ValidTo,
    c.Code as CategoryCode,
    nt.Title,
    nt.Code as Slug,
    l.Code as LanguageCode,
    n.ViewCount,
    n.ApprovedTime,
    CASE 
        WHEN n.Status != 1 THEN '❌ Not Approved'
        WHEN n.ValidFrom IS NOT NULL AND n.ValidFrom > NOW() THEN '❌ ValidFrom in future'
        WHEN n.ValidTo IS NOT NULL AND n.ValidTo < NOW() THEN '❌ ValidTo in past'
        WHEN nt.Id IS NULL THEN '❌ No translation'
        WHEN c.Id IS NULL THEN '⚠️ No category'
        ELSE '✅ Should display'
    END as DisplayStatus
FROM NewsItems n
LEFT JOIN Categories c ON n.CategoryId = c.Id
LEFT JOIN NewsTranslations nt ON n.Id = nt.NewsId
LEFT JOIN Languages l ON nt.LanguageId = l.Id AND l.Code = 'vi'
ORDER BY n.ApprovedTime DESC;

-- 8. Count News by Status
SELECT 
    Status,
    CASE 
        WHEN Status = 0 THEN 'Draft'
        WHEN Status = 1 THEN 'Approved'
        WHEN Status = 2 THEN 'Rejected'
        ELSE 'Unknown'
    END as StatusName,
    COUNT(*) as Count
FROM NewsItems
GROUP BY Status;

-- 9. Count News by Category
SELECT 
    c.Code as CategoryCode,
    c.CategoryType,
    COUNT(n.Id) as NewsCount
FROM Categories c
LEFT JOIN NewsItems n ON c.Id = n.CategoryId AND n.Status = 1
WHERE c.CategoryType = 1
GROUP BY c.Id, c.Code, c.CategoryType
ORDER BY c.SortOrder;

-- 10. Check Category Translations
SELECT 
    c.Id,
    c.Code,
    c.CategoryType,
    ct.LanguageId,
    l.Code as LanguageCode,
    ct.TranslatedName
FROM Categories c
LEFT JOIN CategoryTranslations ct ON c.Id = ct.CategoryId
LEFT JOIN Languages l ON ct.LanguageId = l.Id
WHERE c.CategoryType = 1
ORDER BY c.Code, l.Code;

-- 11. Find News without Translations
SELECT 
    n.Id,
    n.Status,
    n.ApprovedTime,
    COUNT(nt.Id) as TranslationCount
FROM NewsItems n
LEFT JOIN NewsTranslations nt ON n.Id = nt.NewsId
WHERE n.Status = 1
GROUP BY n.Id, n.Status, n.ApprovedTime
HAVING TranslationCount = 0;

-- 12. Find News without Category
SELECT 
    n.Id,
    n.Status,
    n.CategoryId,
    n.ApprovedTime
FROM NewsItems n
WHERE n.Status = 1 AND n.CategoryId IS NULL;

-- 13. Check Date Issues
SELECT 
    n.Id,
    n.Status,
    n.ValidFrom,
    n.ValidTo,
    NOW() as CurrentTime,
    CASE 
        WHEN n.ValidFrom IS NOT NULL AND n.ValidFrom > NOW() THEN '❌ ValidFrom in future'
        WHEN n.ValidTo IS NOT NULL AND n.ValidTo < NOW() THEN '❌ ValidTo in past'
        ELSE '✅ Dates OK'
    END as DateStatus
FROM NewsItems n
WHERE n.Status = 1;

-- 14. Full News Details (for debugging)
SELECT 
    n.Id,
    n.Status,
    n.ValidFrom,
    n.ValidTo,
    n.CategoryId,
    c.Code as CategoryCode,
    c.CategoryType,
    nt.LanguageId,
    l.Code as LanguageCode,
    nt.Title,
    nt.Code as Slug,
    nt.SubContent,
    n.ViewCount,
    n.ApprovedTime,
    n.Image
FROM NewsItems n
LEFT JOIN Categories c ON n.CategoryId = c.Id
LEFT JOIN NewsTranslations nt ON n.Id = nt.NewsId
LEFT JOIN Languages l ON nt.LanguageId = l.Id
WHERE n.Status = 1
ORDER BY n.ApprovedTime DESC, l.Code;
