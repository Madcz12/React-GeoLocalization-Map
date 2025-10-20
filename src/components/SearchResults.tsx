// components/SearchResults.tsx
import React, { useContext } from "react";
import { useMap } from "../hooks/useMap";
import { PlacesContext } from "../context/PlacesContext";

export const SearchResults = () => {
  const { places, isLoadingPlaces } = useContext(PlacesContext);
  const { getRouteBetweenPoints } = useMap();

  if (places.length === 0) {
    if (isLoadingPlaces) {
      return (
        <div className="alert alert-primary mt-2">
          <h6>Buscando</h6>
          <p>Espere por favor...</p>
        </div>
      );
    }
    return <></>;
  }

  const onPlaceClick = (place: any) => {
    const [lng, lat] = place.geometry.coordinates;
    getRouteBetweenPoints([lng, lat]);
  };

  // Función para formatear el nombre del lugar
  const formatPlaceName = (place: any) => {
    if (place.properties.name) {
      return place.properties.name;
    }

    // Si no hay name, usar display_name y tomar la primera parte
    const displayName = place.properties.display_name;
    if (displayName) {
      return displayName.split(",")[0]; // Tomar solo la primera parte
    }

    return "Lugar sin nombre";
  };

  // Función para formatear la dirección
  const formatAddress = (place: any) => {
    const displayName = place.properties.display_name;
    if (displayName) {
      // Tomar máximo las primeras 3 partes para no hacerlo muy largo
      return displayName.split(",").slice(0, 3).join(", ");
    }
    return "Dirección no disponible";
  };

  return (
    <ul className="list-group mt-3">
      {places.map((place) => (
        <li
          key={place.id}
          className="list-group-item list-group-item-action"
          onClick={() => onPlaceClick(place)}
          style={{ cursor: "pointer" }}
        >
          <h6 className="mb-1">{formatPlaceName(place)}</h6>
          <p className="text-muted small mb-0">{formatAddress(place)}</p>
        </li>
      ))}
    </ul>
  );
};
