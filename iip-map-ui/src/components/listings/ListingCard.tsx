"use client";
// ============================================
// LISTING CARD COMPONENT - REDESIGNED
// Matches basic card style from other pages
// ============================================
import Image from "next/image";
import Link from "next/link";
import { HiOutlineMapPin, HiOutlineCurrencyDollar, HiOutlineClock } from "react-icons/hi2";
import { TbRulerMeasure } from "react-icons/tb";
import { Listing } from "@/types/listing.types";

interface ListingCardProps {
  listing: Listing;
  onBookmarkToggle?: (id: string) => void;
}

const ListingCard = ({ listing, onBookmarkToggle }: ListingCardProps) => {
  return (
    <Link href={`/listings/${listing.id}`} className="listing-card">
      <div className="listing-card-image">
        <Image
          src={listing.image}
          alt={listing.title}
          width={400}
          height={240}
          style={{ objectFit: "cover" }}
        />
        <div className="listing-card-badges">
          <div className="listing-card-badge listing-card-badge-type">
            {listing.type === "rent" ? "Cho thuê" : "Sang nhượng"}
          </div>
          <div className={`listing-card-badge listing-card-badge-verified ${listing.verified ? 'verified' : 'unverified'}`}>
            {listing.verified ? "Đã thẩm định" : "Chưa thẩm định"}
          </div>
        </div>
      </div>
      <div className="listing-card-content">
        <h3 className="listing-card-title">{listing.title}</h3>
        <div className="listing-card-location">
          <HiOutlineMapPin />
          <span>{listing.address}</span>
        </div>
        <div className="listing-card-info">
          <div className="listing-info-item">
            <TbRulerMeasure />
            <span>{listing.area}</span>
          </div>
          <div className="listing-info-item">
            <HiOutlineCurrencyDollar />
            <span>{listing.price}</span>
          </div>
          <div className="listing-info-item">
            <HiOutlineClock />
            <span>{listing.duration}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ListingCard;
