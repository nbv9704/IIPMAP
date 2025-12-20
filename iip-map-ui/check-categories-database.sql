-- ============================================
-- SQL Script to Check Categories in Database
-- ============================================

-- 1. Check all categories with CategoryType = 1 (News)
SELECT 
    Id,
    Code,
    CategoryType,
    IsActive,
    SortOrder,
    ParentId,
    CreationTime
FROM Categories
WHERE CategoryType = 1
ORDER BY SortOrder, Code;

-- 2. Check category translations
SELECT 
    c.Id,
    c.Code,
    c.CategoryType,
    c.IsActive,
    ct.LanguageId,
    l.Code as LanguageCode,
    l.Name as LanguageName,
    ct.TranslatedName,
    ct.Code as TranslationCode
FROM Categories c
LEFT JOIN CategoryTranslations ct ON c.Id = ct.CategoryId
LEFT JOIN Languages l ON ct.LanguageId = l.Id
WHERE c.CategoryType = 1
ORDER BY c.SortOrder, c.Code, l.Code;

-- 3. Check categories with Vietnamese translation
SELECT 
    c.Id,
    c.Code,
    c.CategoryType,
    c.IsActive,
    c.SortOrder,
    ct.TranslatedName as VietnameseName,
    ct.Code as TranslationCode
FROM Categories c
LEFT JOIN CategoryTranslations ct ON c.Id = ct.CategoryId
LEFT JOIN Languages l ON ct.LanguageId = l.Id
WHERE c.CategoryType = 1 
  AND l.Code = 'vi'
ORDER BY c.SortOrder, c.Code;

-- 4. Check active categories only
SELECT 
    c.Id,
    c.Code,
    c.CategoryType,
    c.IsActive,
    c.SortOrder,
    COUNT(ct.Id) as TranslationCount
FROM Categories c
LEFT JOIN CategoryTranslations ct ON c.Id = ct.CategoryId
WHERE c.CategoryType = 1 
  AND c.IsActive = 1
GROUP BY c.Id, c.Code, c.CategoryType, c.IsActive, c.SortOrder
ORDER BY c.SortOrder, c.Code;

-- 5. Check categories without translations
SELECT 
    c.Id,
    c.Code,
    c.CategoryType,
    c.IsActive,
    c.SortOrder
FROM Categories c
WHERE c.CategoryType = 1
  AND c.IsActive = 1
  AND NOT EXISTS (
    SELECT 1 FROM CategoryTranslations ct 
    WHERE ct.CategoryId = c.Id
  )
ORDER BY c.SortOrder, c.Code;

-- 6. Check categories without Vietnamese translation
SELECT 
    c.Id,
    c.Code,
    c.CategoryType,
    c.IsActive,
    c.SortOrder
FROM Categories c
WHERE c.CategoryType = 1
  AND c.IsActive = 1
  AND NOT EXISTS (
    SELECT 1 FROM CategoryTranslations ct 
    JOIN Languages l ON ct.LanguageId = l.Id
    WHERE ct.CategoryId = c.Id AND l.Code = 'vi'
  )
ORDER BY c.SortOrder, c.Code;

-- 7. Check languages available
SELECT 
    Id,
    Code,
    Name,
    IsDefault,
    IsActive
FROM Languages
ORDER BY IsDefault DESC, Code;

-- 8. Count categories by status
SELECT 
    CategoryType,
    IsActive,
    COUNT(*) as Count
FROM Categories
WHERE CategoryType = 1
GROUP BY CategoryType, IsActive;

-- 9. Full category details for debugging
SELECT 
    c.Id,
    c.Code,
    c.CategoryType,
    c.IsActive,
    c.SortOrder,
    c.ParentId,
    c.CreationTime,
    c.LastModificationTime,
    GROUP_CONCAT(
        CONCAT(l.Code, ':', ct.TranslatedName) 
        SEPARATOR ' | '
    ) as Translations
FROM Categories c
LEFT JOIN CategoryTranslations ct ON c.Id = ct.CategoryId
LEFT JOIN Languages l ON ct.LanguageId = l.Id
WHERE c.CategoryType = 1
GROUP BY c.Id, c.Code, c.CategoryType, c.IsActive, c.SortOrder, c.ParentId, c.CreationTime, c.LastModificationTime
ORDER BY c.SortOrder, c.Code;

-- 10. Expected categories for News (should have these)
-- This is what we expect to see:
/*
Expected categories:
- Code: 'qna' (Hỏi đáp / Q&A)
- Code: 'market' (Thị trường / Market)
- Code: 'planning' (Quy hoạch / Planning)
- Code: 'activity' (Hoạt động / Activity)

All should have:
- CategoryType = 1
- IsActive = 1
- Vietnamese translation (LanguageCode = 'vi')
*/
