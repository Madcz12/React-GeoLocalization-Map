// contexts/PlacesContext.tsx
import React, { createContext, useContext, useEffect, useReducer } from "react";
import { searchApi } from "../apis";
import { Feature, PlacesResponse } from "../interfaces/places";

export interface PlacesState {
  isLoading: boolean;
  userLocation?: [number, number];
  isLoadingPlaces: boolean;
  places: Feature[];
}

const PlacesInitialState: PlacesState = {
  isLoading: true,
  userLocation: undefined,
  isLoadingPlaces: false,
  places: [],
};

type PlacesAction =
  | { type: "setUserLocation"; payload: [number, number] }
  | { type: "setLoadingPlaces" }
  | { type: "setPlaces"; payload: Feature[] };

const PlacesReducer = (
  state: PlacesState,
  action: PlacesAction
): PlacesState => {
  switch (action.type) {
    case "setUserLocation":
      return {
        ...state,
        isLoading: false,
        userLocation: action.payload,
      };
    case "setLoadingPlaces":
      return {
        ...state,
        isLoadingPlaces: true,
        places: [],
      };
    case "setPlaces":
      return {
        ...state,
        isLoadingPlaces: false,
        places: action.payload,
      };
    default:
      return state;
  }
};

interface PlacesContextProps {
  isLoading: boolean;
  userLocation?: [number, number];
  searchPlacesByTerm: (query: string) => Promise<Feature[]>;
  places: Feature[];
  isLoadingPlaces: boolean;
}

export const PlacesContext = createContext({} as PlacesContextProps);

export const PlacesProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(PlacesReducer, PlacesInitialState);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        dispatch({
          type: "setUserLocation",
          payload: [coords.longitude, coords.latitude],
        });
      },
      (err) => {
        console.error(err);
        // Ubicación por defecto (ej: Madrid)
        dispatch({
          type: "setUserLocation",
          payload: [-3.70379, 40.41678],
        });
      }
    );
  }, []);

  // contexts/PlacesContext.tsx (solo la función searchPlacesByTerm)
  const searchPlacesByTerm = async (query: string): Promise<Feature[]> => {
    if (query.length === 0) {
      dispatch({ type: "setPlaces", payload: [] });
      return [];
    }

    if (!state.userLocation) throw new Error("No hay ubicación del usuario");

    dispatch({ type: "setLoadingPlaces" });

    try {
      // ✅ Cambiar el tipo a any[] o NominatimPlace[] ya que Nominatim devuelve un array directo
      const resp = await searchApi.get<any[]>(`/search`, {
        params: {
          q: query,
          format: "jsonv2",
          limit: 5,
          "accept-language": "es",
          countrycodes: "es", // Opcional: limita a España
          addressdetails: 1,
        },
      });

      console.log("Respuesta de la API:", resp.data); // Para debug

      // ✅ Ahora resp.data es un array, no un objeto con features
      const places: Feature[] = resp.data.map((place: any, index) => ({
        id: `${place.place_id || index}`,
        type: "Feature",
        place_type: ["place"],
        properties: {
          name: place.display_name?.split(",")[0] || `Lugar ${index + 1}`,
          display_name: place.display_name,
          address: place.address,
          ...place,
        },
        geometry: {
          type: "Point",
          coordinates: [parseFloat(place.lon), parseFloat(place.lat)],
        },
      }));

      dispatch({ type: "setPlaces", payload: places });
      return places;
    } catch (error) {
      console.error("Error buscando lugares:", error);
      dispatch({ type: "setPlaces", payload: [] });
      return [];
    }
  };

  return (
    <PlacesContext.Provider
      value={{
        ...state,
        searchPlacesByTerm,
      }}
    >
      {children}
    </PlacesContext.Provider>
  );
};

export const usePlaces = () => {
  const context = useContext(PlacesContext);
  if (!context) {
    throw new Error("usePlaces debe usarse dentro de PlacesProvider");
  }
  return context;
};
