// contexts/DirectionsContext.tsx
import React, { createContext, useContext, useReducer } from "react";
import { directionsApi } from "../apis";
import { Feature } from "../interfaces/places";
import {
  DirectionsResponse,
  RouteGeometry as OSRMGeometry,
} from "../interfaces/directions";
import { RouteInfo } from "../interfaces/route";
import { usePlaces } from "./PlacesContext";

export interface DirectionsState {
  route?: RouteInfo;
  isLoading: boolean;
}

const DirectionsInitialState: DirectionsState = {
  route: undefined,
  isLoading: false,
};

type DirectionsAction =
  | { type: "setLoading" }
  | { type: "setRoute"; payload: RouteInfo }
  | { type: "clearRoute" };

const DirectionsReducer = (
  state: DirectionsState,
  action: DirectionsAction
): DirectionsState => {
  switch (action.type) {
    case "setLoading":
      return {
        ...state,
        isLoading: true,
      };
    case "setRoute":
      return {
        isLoading: false,
        route: action.payload,
      };
    case "clearRoute":
      return DirectionsInitialState;
    default:
      return state;
  }
};

interface DirectionsContextProps {
  route?: RouteInfo;
  isLoading: boolean;
  getRouteBetweenPoints: (end: [number, number]) => Promise<void>;
  clearRoute: () => void;
}

export const DirectionsContext = createContext({} as DirectionsContextProps);

export const DirectionsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [state, dispatch] = useReducer(
    DirectionsReducer,
    DirectionsInitialState
  );
  const { userLocation } = usePlaces();

  const getRouteBetweenPoints = async (end: [number, number]) => {
    if (!userLocation) {
      throw new Error("No hay ubicación de origen");
    }

    dispatch({ type: "setLoading" });

    try {
      const resp = await directionsApi.get<DirectionsResponse>(
        `/driving/${userLocation[0]},${userLocation[1]};${end[0]},${end[1]}?overview=full&geometries=geojson`
      );

      const { distance, duration, geometry } = resp.data.routes[0];

      const routeInfo: RouteInfo = {
        geometry: geometry as OSRMGeometry,
        duration: Math.round(duration / 60), // minutos
        distance: Math.round(distance / 1000), // kilómetros
      };

      dispatch({
        type: "setRoute",
        payload: routeInfo,
      });
    } catch (error) {
      console.error("Error al obtener la ruta:", error);
      dispatch({ type: "clearRoute" });
    }
  };

  const clearRoute = () => {
    dispatch({ type: "clearRoute" });
  };

  return (
    <DirectionsContext.Provider
      value={{
        ...state,
        getRouteBetweenPoints,
        clearRoute,
      }}
    >
      {children}
    </DirectionsContext.Provider>
  );
};
