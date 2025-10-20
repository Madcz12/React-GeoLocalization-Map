// components/LoadingPlaces.tsx
import React, { useContext } from "react";
import { PlacesContext } from "../context/PlacesContext";


export const LoadingPlaces = () => {
  const { isLoadingPlaces } = useContext(PlacesContext);

  if (!isLoadingPlaces) return null;

  return (
    <div className="alert alert-primary mt-2">
      <h6>Buscando</h6>
      <p>Espere por favor...</p>
    </div>
  );
};
