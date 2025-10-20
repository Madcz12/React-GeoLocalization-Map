// components/SearchBar.tsx
import React, { useContext, useState } from "react";
import { SearchResults } from "./SearchResults";
import { PlacesContext } from "../context/PlacesContext";

export const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(
    null
  );
  const { searchPlacesByTerm, isLoadingPlaces } = useContext(PlacesContext);

  const onQueryChanged = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);

    // Clear previous timeout
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    // Set new timeout for debouncing
    if (value.length > 2) {
      const timeout = setTimeout(async () => {
        try {
          await searchPlacesByTerm(value);
        } catch (error) {
          console.error("Error en búsqueda:", error);
        }
      }, 500); // Wait 500ms after user stops typing

      setSearchTimeout(timeout);
    } else if (value.length === 0) {
      // Clear results if search is empty
      await searchPlacesByTerm("");
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        className="form-control"
        placeholder="Buscar lugar (ej: San Félix, Madrid, etc)..."
        value={searchTerm}
        onChange={onQueryChanged}
      />

      <SearchResults />
    </div>
  );
};
