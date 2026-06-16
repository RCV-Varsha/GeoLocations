import {
  createContext,
  useContext,
  useState,
} from "react";

import locationsData from "../data/locations.json";


const LocationContext = createContext<any>(null);

export function LocationProvider({
  children,
}: any) {

const [points] = useState(
  locationsData.data.points_50km
);

const [selectedLocation,
setSelectedLocation] =
useState(null);

  

  return (
    <LocationContext.Provider
      value={{
        points,

        selectedLocation,
        setSelectedLocation,
      }}
    >
      {children}

    </LocationContext.Provider>
  );
}

export function useLocations() {
  return useContext(LocationContext);
}