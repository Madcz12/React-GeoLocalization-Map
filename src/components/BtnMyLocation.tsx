// components/BtnMyLocation.tsx
import React, { useContext } from "react";
import { useMap } from "react-leaflet";
import { PlacesContext } from "../context/PlacesContext";

export const BtnMyLocation = () => {
  const map = useMap(); // Hook de react-leaflet para acceder al mapa
  const { userLocation } = useContext(PlacesContext);

  const onClick = () => {
    if (!userLocation) {
      alert("No hay ubicación de usuario disponible");
      return;
    }

    // Usar flyTo de Leaflet para animar hacia la ubicación
    map.flyTo([userLocation[1], userLocation[0]], 14, {
      duration: 1.5,
    });
  };

  return (
    <button
      className="btn btn-primary"
      onClick={onClick}
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 999,
      }}
    >
      Mi Ubicación
    </button>
  );
};
