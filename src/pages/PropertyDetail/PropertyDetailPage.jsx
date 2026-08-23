import React, { useCallback } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router";
import PropertyDetail from "../BrowseProperties/Sections/PropertyDetail";
import { useProperties } from "../../context/PropertiesContext";
import { useFavorites } from "../../context/FavoritesContext";
import usePageTitle from "../../hooks/usePageTitle";

function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { favorites, toggleFavorite } = useFavorites();
  const { properties, loading } = useProperties();

  const property = properties.find((p) => String(p.id) === id) || null;
  usePageTitle(property?.title);

  // `location.key === "default"` means this page was loaded directly (a
  // fresh visit or a refresh) rather than reached by in-app navigation —
  // there's nothing to go back to, so send them to the browse page instead
  // of leaving the back button doing nothing (or leaving the app).
  const goBack = useCallback(() => {
    if (location.key === "default") {
      navigate(`/properties/${property?.listingType ?? "rent"}`);
    } else {
      navigate(-1);
    }
  }, [navigate, location, property]);

  if (loading) {
    return (
      <div className="min-h-screen bg-primary-500 pt-20 lg:pt-24 flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-500/20 border-t-accent-500" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-primary-500 pt-20 lg:pt-24 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-lg font-medium text-main mb-2">
            This property doesn&rsquo;t exist or is no longer listed.
          </p>
          <Link to="/properties/rent" className="text-accent-500 font-medium hover:underline">
            Back to properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-500 pt-20 lg:pt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <PropertyDetail
          property={property}
          allProperties={properties}
          onClose={goBack}
          onSelectProperty={(nextId) => navigate(`/property/${nextId}`)}
          isFavorited={favorites.has(property.id)}
          onToggleFavorite={toggleFavorite}
        />
      </div>
    </div>
  );
}

export default PropertyDetailPage;
