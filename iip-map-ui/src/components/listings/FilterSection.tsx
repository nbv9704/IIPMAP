"use client";
// ============================================
// FILTER SECTION COMPONENT
// ============================================
import { useState } from "react";
import { ListingFilters } from "@/types/listing.types";

interface FilterSectionProps {
  totalCount: number;
  onFilterChange?: (filters: ListingFilters) => void;
}

const FilterSection = ({ totalCount, onFilterChange }: FilterSectionProps) => {
  const [filters, setFilters] = useState<ListingFilters>({
    location: "",
    category: "",
    priceRange: "",
    searchQuery: "",
  });

  const handleFilterChange = (key: keyof ListingFilters, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  return (
    <div className="filter-section">
      <div className="filter-section__header">
        <h2 className="filter-section__title">Tất cả ({totalCount})</h2>
      </div>

      <div className="filter-section__controls">
        {/* Left: Dropdowns */}
        <div className="filter-section__dropdowns">
          {/* Location Filter */}
          <div className="filter-dropdown">
            <select
              className="filter-dropdown__select"
              value={filters.location}
              onChange={(e) => handleFilterChange("location", e.target.value)}
            >
              <option value="">Địa điểm</option>
              <option value="bac-ninh">Bắc Ninh</option>
              <option value="ha-noi">Hà Nội</option>
              <option value="hai-phong">Hải Phòng</option>
            </select>
            <svg className="filter-dropdown__icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 8L10 13L15 8" fill="currentColor"/>
            </svg>
          </div>

          {/* Category Filter */}
          <div className="filter-dropdown">
            <select
              className="filter-dropdown__select"
              value={filters.category}
              onChange={(e) => handleFilterChange("category", e.target.value)}
            >
              <option value="">Loại hình</option>
              <option value="kcn">Khu công nghiệp</option>
              <option value="kcx">Khu chế xuất</option>
              <option value="kkt">Khu kinh tế</option>
            </select>
            <svg className="filter-dropdown__icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 8L10 13L15 8" fill="currentColor"/>
            </svg>
          </div>

          {/* Price Range Filter */}
          <div className="filter-dropdown">
            <select
              className="filter-dropdown__select"
              value={filters.priceRange}
              onChange={(e) => handleFilterChange("priceRange", e.target.value)}
            >
              <option value="">Giá thuê</option>
              <option value="0-50">0 - 50 USD/m2</option>
              <option value="50-100">50 - 100 USD/m2</option>
              <option value="100-200">100 - 200 USD/m2</option>
              <option value="200+">200+ USD/m2</option>
            </select>
            <svg className="filter-dropdown__icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 8L10 13L15 8" fill="currentColor"/>
            </svg>
          </div>
        </div>

        {/* Right: Search Box */}
        <div className="filter-section__search">
          <input
            type="text"
            className="filter-section__search-input"
            placeholder="Tìm kiếm"
            value={filters.searchQuery}
            onChange={(e) => handleFilterChange("searchQuery", e.target.value)}
          />
          <svg className="filter-section__search-icon" width="27" height="27" viewBox="0 0 27 27" fill="none">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
            <path d="M16 16L22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default FilterSection;
