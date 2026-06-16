import {
  useLocations,
}
from "../context/LocationContext";

export default function LocationInfoPanel() {

  const {
    selectedLocation,
  } =
  useLocations();

  if (!selectedLocation) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 20,
        top: 20,

        background: "white",

        padding: 12,

        zIndex: 1000,

        border:
          "1px solid #ccc",
      }}
    >
      <h3>
        Location Details
      </h3>

      <p>
        Name:
        {selectedLocation.name}
      </p>

      <p>
        Place:
        {selectedLocation.place}
      </p>

      <p>
        Distance:
        {selectedLocation.distance}
      </p>
    </div>
  );
}