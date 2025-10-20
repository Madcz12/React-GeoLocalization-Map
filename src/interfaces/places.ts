// interfaces/places.ts

// Para la respuesta de Nominatim (OpenStreetMap)
export interface NominatimPlace {
  place_id: number;
  licence: string;
  osm_type: string;
  osm_id: number;
  boundingbox: string[];
  lat: string;
  lon: string;
  display_name: string;
  class: string;
  type: string;
  importance: number;
  address: any;
}

// Para mantener compatibilidad con el código existente
export interface PlacesResponse {
  type: string;
  features: Feature[];
}

export interface Feature {
  id: string;
  type: string;
  place_type: string[];
  properties: Properties;
  geometry: Geometry;
  bbox?: number[];
}

export interface Properties {
  [key: string]: any;
  name?: string;
  display_name?: string;
  address?: any;
}

export interface Geometry {
  type: string;
  coordinates: number[]; // [longitude, latitude]
}