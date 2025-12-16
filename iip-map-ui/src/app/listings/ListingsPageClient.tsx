"use client";
// ============================================
// LISTINGS PAGE CLIENT
// ============================================
import { useEffect, useState } from "react";
import HeaderIIP from "@/layouts/headers/HeaderIIP";
import FooterIIP from "@/layouts/footers/FooterIIP";
import FilterSection from "@/components/listings/FilterSection";
import ListingCard from "@/components/listings/ListingCard";
import Pagination from "@/components/listings/Pagination";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";
import { mockListings } from "@/data/listingsData";
import { Listing, ListingFilters } from "@/types/listing.types";
import "@/styles/listings.scss";

const ITEMS_PER_PAGE = 16;

const ListingsPageClient = () => {
  const { currentLang } = useLanguage();
  const [currentPage, setCurrentPage] = useState(1);
  const [listings, setListings] = useState<Listing[]>(mockListings);
  const [filters, setFilters] = useState<ListingFilters>({
    location: "",
    category: "",
    priceRange: "",
    searchQuery: "",
  });

  useEffect(() => {
    document.title = `${getTranslation(currentLang, "pageTitle.listings")} - ${getTranslation(currentLang, "pageTitle.siteName")}`;
  }, [currentLang]);

  const handleFilterChange = (newFilters: ListingFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    // TODO: Apply filters to listings
  };

  const handleBookmarkToggle = (id: string) => {
    setListings((prev) =>
      prev.map((listing) =>
        listing.id === id ? { ...listing, isBookmarked: !listing.isBookmarked } : listing
      )
    );
  };

  const totalPages = Math.ceil(listings.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentListings = listings.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <>
      <HeaderIIP />

      {/* Hero Section */}
      <div className="listings-hero">
        <div className="listings-hero__overlay" />
        <h1 className="listings-hero__title">Tin mua bán của IIP</h1>
      </div>

      {/* Main Content */}
      <div className="listings-content">
        <div className="listings-container">
          {/* Filter Section */}
          <FilterSection totalCount={listings.length} onFilterChange={handleFilterChange} />

          {/* Listings Grid */}
          <div className="listings-grid">
            {currentListings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                onBookmarkToggle={handleBookmarkToggle}
              />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      <FooterIIP />
    </>
  );
};

export default ListingsPageClient;
