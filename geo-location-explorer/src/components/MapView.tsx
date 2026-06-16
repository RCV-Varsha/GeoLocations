import { useEffect, useRef } from "react";

import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";

import { fromLonLat } from "ol/proj";

import VectorSource from "ol/source/Vector";
import VectorLayer from "ol/layer/Vector";
import Feature from "ol/Feature";
import Point from "ol/geom/Point";

import { useLocations }from "../context/LocationContext";

import Style from "ol/style/Style";
import CircleStyle from "ol/style/Circle";
import Fill from "ol/style/Fill";
import Stroke from "ol/style/Stroke";

import { boundingExtent } from "ol/extent";

import Select from "ol/interaction/Select";
import { click } from "ol/events/condition";

export default function MapView() {
  const mapRef = useRef<HTMLDivElement>(null);
  const { points,setSelectedLocation } = useLocations();  


  useEffect(() => {
    if (!mapRef.current) return;
     if (points.length === 0) return;
console.log(points);
console.log(points.length);

    const features = points.map((location) => {
      const [lon, lat] = location.geom.coordinates;
      return new Feature({
        geometry: new Point(fromLonLat([lon, lat])),
        name: location.name,
        place: location.place,
        distance: location.distance_km,
        
      });
    });

console.log("Features:", features.length);

const coordinates = points.map(location =>
  fromLonLat(location.geom.coordinates)
);

const extent = boundingExtent(coordinates);

console.log("Points:", points.length);
console.log("Coordinates:", coordinates.length);
console.log("Extent:", extent);

    const vectorSource = new VectorSource({
      features,
    });

      const markerLayer = new VectorLayer({
    source: vectorSource,

    style: new Style({
      image: new CircleStyle({
        radius: 5,

        fill: new Fill({
          color: "#ff0000",
        }),

        stroke: new Stroke({
          color: "#ffffff",
          width: 1,
        }),
      }),
    }),
  });

      const map = new Map({
      target: mapRef.current,

      layers: [
        new TileLayer({
          source: new OSM(),
        }),

        markerLayer,
      ],

      view: new View({
        center: fromLonLat([72.8317, 21.2095]),
        zoom: 5,
      }),
    });

if (coordinates.length > 0) {
  map.getView().fit(extent, {
    padding: [50, 50, 50, 50],
    maxZoom: 11,
  });
}

const select =
  new Select({
    condition: click,
  });

map.addInteraction(select);
select.on(
  "select",
  (event) => {

    const feature =
      event.selected[0];

    if (!feature) return;

    setSelectedLocation({
      name:
        feature.get("name"),

      place:
        feature.get("place"),

      distance:
        feature.get("distance"),
    });
  }
);

    return () => {
      map.setTarget(undefined);
    };
  }, [points]);


  return (
<div
  id="map-container"
  ref={mapRef}
  style={{
    width: "100%",
    height: "100vh",
  }}
/>
  );
}
