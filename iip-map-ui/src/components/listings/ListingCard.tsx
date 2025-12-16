"use client";
// ============================================
// LISTING CARD COMPONENT
// ============================================
import Image from "next/image";
import { Listing } from "@/types/listing.types";

interface ListingCardProps {
  listing: Listing;
  onBookmarkToggle?: (id: string) => void;
}

const ListingCard = ({ listing, onBookmarkToggle }: ListingCardProps) => {
  return (
    <div className="listing-card">
      {/* Image */}
      <div className="listing-card__image">
        <Image
          src={listing.image}
          alt={listing.title}
          width={150}
          height={89}
          className="listing-card__img"
        />
      </div>

      {/* Content */}
      <div className="listing-card__content">
        {/* Title */}
        <h3 className="listing-card__title">{listing.title}</h3>

        {/* Address */}
        <div className="listing-card__address">
          <svg className="listing-card__icon" width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M7.5 0C4.46 0 2 2.46 2 5.5C2 9.5 7.5 15 7.5 15C7.5 15 13 9.5 13 5.5C13 2.46 10.54 0 7.5 0ZM7.5 7.5C6.4 7.5 5.5 6.6 5.5 5.5C5.5 4.4 6.4 3.5 7.5 3.5C8.6 3.5 9.5 4.4 9.5 5.5C9.5 6.6 8.6 7.5 7.5 7.5Z" fill="currentColor"/>
          </svg>
          <span>{listing.address}</span>
        </div>

        {/* Info Row 1 */}
        <div className="listing-card__info-row">
          {/* Area */}
          <div className="listing-card__info-item">
            <svg className="listing-card__info-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="5" y="5" width="6" height="5" stroke="currentColor" strokeWidth="1"/>
              <rect x="0" y="0" width="16" height="16" fill="currentColor" fillOpacity="0.1"/>
            </svg>
            <span>{listing.area}</span>
          </div>

          {/* Vacant Land */}
          <div className="listing-card__info-item">
            <svg className="listing-card__info-icon" width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M0 15L15 0V15H0Z" fill="currentColor"/>
            </svg>
            <span>Qũy đất: {listing.vacantLand}</span>
          </div>
        </div>

        {/* Info Row 2 */}
        <div className="listing-card__info-row">
          {/* Duration */}
          <div className="listing-card__info-item">
            <svg className="listing-card__info-icon" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="6.5" stroke="currentColor"/>
              <path d="M7 3V7L10 10" stroke="currentColor" strokeLinecap="round"/>
            </svg>
            <span>{listing.duration}</span>
          </div>

          {/* Price */}
          <div className="listing-card__info-item">
            <svg className="listing-card__info-icon" width="8" height="14" viewBox="0 0 8 14" fill="none">
              <path d="M4 0V2M4 12V14M1 3H5.5C6.33 3 7 3.67 7 4.5C7 5.33 6.33 6 5.5 6H1M1 8H5.5C6.33 8 7 8.67 7 9.5C7 10.33 6.33 11 5.5 11H1" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            <span>{listing.price}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="listing-card__actions">
        {/* Location Pin */}
        <button className="listing-card__action-btn" aria-label="View location">
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M7.5 0C4.46 0 2 2.46 2 5.5C2 9.5 7.5 15 7.5 15C7.5 15 13 9.5 13 5.5C13 2.46 10.54 0 7.5 0Z" fill="currentColor"/>
          </svg>
        </button>

        {/* Bookmark */}
        <button
          className={`listing-card__action-btn ${listing.isBookmarked ? "active" : ""}`}
          onClick={() => onBookmarkToggle?.(listing.id)}
          aria-label="Bookmark"
        >
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
            <path d="M5.5 0L6.7 3.5H10.5L7.4 5.7L8.6 9.2L5.5 7L2.4 9.2L3.6 5.7L0.5 3.5H4.3L5.5 0Z" fill="currentColor" stroke="currentColor" strokeWidth="1.33"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ListingCard;
