"use client";
// ============================================
// LISTINGS PAGE CLIENT - REDESIGNED
// ============================================
import { useEffect, useState, useMemo } from "react";
import HeaderIIP from "@/layouts/headers/HeaderIIP";
import FooterIIP from "@/layouts/footers/FooterIIP";
import FilterSection from "@/components/listings/FilterSection";
import ListingCard from "@/components/listings/ListingCard";
import Pagination from "@/components/listings/Pagination";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";
import { mockListings } from "@/data/listingsData";
import { Listing } from "@/types/listing.types";
import "@/styles/listings.scss";

const ITEMS_PER_PAGE = 10;

const ListingsPageClient = () => {
  const { currentLang } = useLanguage();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [filters, setFilters] = useState({
    type: "",
    location: "",
    area: "",
    price: "",
  });

  useEffect(() => {
    document.title = `${getTranslation(currentLang, "pageTitle.listings")} - ${getTranslation(currentLang, "pageTitle.siteName")}`;
  }, [currentLang]);

  // Filter listings based on filters and search
  const filteredListings = useMemo(() => {
    return mockListings.filter((listing) => {
      // Type filter
      if (filters.type && filters.type !== "Loại hình") {
        if (filters.type === "Cho thuê" && listing.type !== "rent") return false;
        if (filters.type === "Sang nhượng" && listing.type !== "transfer") return false;
      }
      
      // Location filter
      if (filters.location && !listing.address.includes(filters.location)) return false;
      
      // Area filter (you may need to adjust based on your data structure)
      if (filters.area && filters.area !== "Quy mô") {
        // Add area filtering logic based on your data
      }
      
      // Price filter (you may need to adjust based on your data structure)
      if (filters.price && filters.price !== "Giá thuê") {
        // Add price filtering logic based on your data
      }
      
      // Search keyword
      if (searchKeyword) {
        const keyword = searchKeyword.toLowerCase();
        const matchesTitle = listing.title.toLowerCase().includes(keyword);
        const matchesAddress = listing.address.toLowerCase().includes(keyword);
        if (!matchesTitle && !matchesAddress) return false;
      }
      
      return true;
    });
  }, [filters, searchKeyword]);

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleBookmarkToggle = (id: string) => {
    // Bookmark toggle logic
    console.log("Toggle bookmark for:", id);
  };

  const totalPages = Math.ceil(filteredListings.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentListings = filteredListings.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <>
      <HeaderIIP />

      {/* Hero Section */}
      <div className="listings-hero">
        <div className="listings-hero__overlay" />
        <h1 className="listings-hero__title">TIN MUA BÁN CỦA IIP</h1>
      </div>

      {/* Main Content */}
      <div className="listings-content">
        <div className="listings-container">
          {/* Filters and Search Bar */}
          <div className="listings-search-filter-wrapper">
            {/* Filter Section */}
            <FilterSection 
              onFilterChange={handleFilterChange}
              selectedType={filters.type}
              selectedProvince={filters.location}
              selectedArea={filters.area}
              selectedPrice={filters.price}
            />

            <form onSubmit={handleSearch} className="listings-search-form">
              <input
                type="text"
                placeholder="Tìm kiếm bất động sản..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="listings-search-input"
              />
              <button type="submit" className="listings-search-btn">
                <i className="bi bi-search" />
              </button>
            </form>
          </div>

          {/* Results Count */}
          <div className="listings-results-info">
            <p>
              Hiển thị <strong>{currentListings.length}</strong> /{" "}
              {filteredListings.length} kết quả
            </p>
          </div>

          {/* Listings Grid */}
          {currentListings.length === 0 ? (
            <div className="listings-empty">
              <p>Không tìm thấy bất động sản phù hợp</p>
            </div>
          ) : (
            <div className="listings-grid">
              {currentListings.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  onBookmarkToggle={handleBookmarkToggle}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </div>

      <FooterIIP />
    </>
  );
};

export default ListingsPageClient;
