// components/MapView.tsx
import React, { useContext, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  Polyline,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { DirectionsContext } from "../context/DirectionsContext";
import { BtnMyLocation } from './BtnMyLocation'; // ← Importar el botón
import { PlacesContext } from "../context/PlacesContext";


// Fix para los iconos de Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Componente para la ruta
const RoutePolyline = () => {
  const { route } = useContext(DirectionsContext);

  if (!route) return null;

  // Convertir coordenadas [lng, lat] a [lat, lng] para Leaflet
  const polylinePositions = route.geometry.coordinates.map(
    (coord) => [coord[1], coord[0]] as [number, number]
  );

  return (
    <Polyline
      positions={polylinePositions}
      color="blue"
      weight={4}
      opacity={0.7}
    />
  );
};

// Componente para centrar el mapa
const MapCenterHandler = () => {
  const map = useMap();
  const { userLocation } = useContext(PlacesContext);
  const { route } = useContext(DirectionsContext);

  useEffect(() => {
    if (userLocation) {
      map.setView([userLocation[1], userLocation[0]], 13);
    }
  }, [userLocation, map]);

  useEffect(() => {
    if (route && route.geometry.coordinates.length > 0) {
      const coordinates = route.geometry.coordinates;
      const bounds = L.latLngBounds(
        coordinates.map((coord) => [coord[1], coord[0]] as [number, number])
      );
      map.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [route, map]);

  return null;
};

const MapControls = () => {
  return (
    <>
      <BtnMyLocation />
    </>
  );
};

export const MapView = () => {

  const { userLocation, isLoading } = useContext(PlacesContext);
  const { isLoading: isLoadingRoute } = useContext(DirectionsContext);

  if (isLoading) {
    return (
      <div className="loading-map d-flex justify-content-center align-items-center">
        <div className="text-center">
          <h3>Espere por favor</h3>
          <span>Obteniendo ubicación...</span>
        </div>
      </div>
    );
  }

  if (!userLocation) {
    return <div>Error al obtener la ubicación</div>;
  }

  return (
    <div className="map-container">
      {isLoadingRoute && (
        <div className="route-loading-overlay">
          <div className="alert alert-info">Calculando ruta...</div>
        </div>
      )}

      <MapContainer
        center={[userLocation[1], userLocation[0]]}
        zoom={13}
        style={{ height: "100vh", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[userLocation[1], userLocation[0]]}>
          <Popup>Tu ubicación actual</Popup>
        </Marker>

        <RoutePolyline />
        <MapCenterHandler />
        <MapControls />
      </MapContainer>
    </div>
  );
};
