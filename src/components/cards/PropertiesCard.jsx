// PropertiesCard.jsx
import React, { useState } from "react";

import { FaHeart, FaRegHeart } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { TbBed } from "react-icons/tb";
import { LuBath } from "react-icons/lu";
import { PiArrowsOutSimpleBold } from "react-icons/pi";

function PropertiesCard({
  image,
  title,
  location,
  beds,
  baths,
  area,
  type,
  status,
  isFavorited: isFavoritedProp,
  onFavoriteToggle,
  onSchedule,
}) {
  const [localFavorited, setLocalFavorited] = useState(false);
  const isControlled = isFavoritedProp !== undefined;
  const isFavorited = isControlled ? isFavoritedProp : localFavorited;

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isControlled) setLocalFavorited((prev) => !prev);
    onFavoriteToggle?.(!isFavorited);
  };

  const handleScheduleClick = (e) => {
    e.stopPropagation();
    onSchedule?.();
  };

  return (
    <article className="group relative bg-white rounded-md overflow-hidden transition-all duration-500 shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.12)] h-full flex flex-col">
      {/* Image Container - aspect-ratio based so it scales cleanly at every breakpoint */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-md bg-primary-500 shrink-0">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover select-none transition-all duration-700 group-hover:scale-105 group-hover:brightness-95"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />

        {/* Status + Type badges (status was being passed in but never rendered) */}
        <div className="absolute top-4 left-4 sm:top-5 sm:left-5 flex items-center gap-2">
          <div
            className={`px-3 py-1.5 uppercase tracking-[0.15em] text-[10px] rounded-sm shadow-sm text-white ${
              status === "For Sale" ? "bg-accent-500" : "bg-main"
            }`}
          >
            {status}
          </div>
          <div className="text-accent-500 bg-white px-3 py-1.5 uppercase tracking-[0.15em] text-[10px] rounded-sm shadow-sm">
            {type}
          </div>
        </div>

        {/* Favorite Button - now actually toggles */}
        <button
          type="button"
          onClick={handleFavoriteClick}
          aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorited}
          className="group/fav absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 hover:bg-accent-500 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
        >
          {isFavorited ? (
            <FaHeart className="w-4 h-4 text-accent-500 group-hover/fav:text-white" />
          ) : (
            <FaRegHeart className="w-4 h-4 text-main transition-colors duration-200 group-hover/fav:text-white" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="relative p-4 sm:p-5 flex flex-col grow">
        <h3 className="mb-2 sm:mb-2.5 text-[15px] sm:text-base text-main font-medium tracking-tight line-clamp-1">
          {title}
        </h3>

        <div className="flex items-center gap-2 mb-4 sm:mb-5">
          <IoLocationOutline className="w-3.5 h-3.5 text-accent-500 shrink-0" />
          <p className="text-[13px] text-secondary line-clamp-1">{location}</p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 pb-4 border-b border-gold-500/20">
          <div className="flex flex-col items-center gap-2">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-500 flex items-center justify-center transition-colors duration-300 group-hover:bg-accent-500/10">
              <TbBed className="w-5 h-5 text-accent-500" />
            </div>
            <span className="text-[12px] text-main text-center">
              {beds} {beds === 1 ? "Bed" : "Beds"}
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-500 flex items-center justify-center transition-colors duration-300 group-hover:bg-accent-500/10">
              <LuBath className="w-5 h-5 text-accent-500" />
            </div>
            <span className="text-[12px] text-main text-center">
              {baths} {baths === 1 ? "Bath" : "Baths"}
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-500 flex items-center justify-center transition-colors duration-300 group-hover:bg-accent-500/10">
              <PiArrowsOutSimpleBold className="w-5 h-5 text-accent-500" />
            </div>
            <span className="text-[12px] text-main text-center">{area} m²</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleScheduleClick}
          className="mt-auto w-full py-3 bg-linear-to-r from-accent-500 to-accent-600 text-white uppercase tracking-[0.14em] text-[10.5px] rounded-md transition-transform duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
        >
          <span>Schedule Viewing</span>
        </button>
      </div>
    </article>
  );
}

export default PropertiesCard;