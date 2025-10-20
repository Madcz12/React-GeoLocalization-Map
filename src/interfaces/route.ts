export interface RouteInfo {
  geometry: RouteGeometry;
  duration: number;
  distance: number;
}

export interface RouteGeometry {
  type: string;
  coordinates: [number, number][];
}