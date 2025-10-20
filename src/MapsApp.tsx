import React from "react";


import { MapView } from "./components/MapView";
import { SearchBar } from "./components/SearchBar";
import "./styles.css";
import { DirectionsProvider } from "./context/DirectionsContext";
import { PlacesProvider } from "./context/PlacesContext";

export const MapsApp = () => {
  return (
    <PlacesProvider>
      <DirectionsProvider>
        <div className="App">
          <SearchBar />
          <MapView />
        </div>
      </DirectionsProvider>
    </PlacesProvider>
  );
};
