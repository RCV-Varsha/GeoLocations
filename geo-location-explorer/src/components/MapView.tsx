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

import locationsData from "../data/locations.json";

import Style from "ol/style/Style";
import CircleStyle from "ol/style/Circle";
import Fill from "ol/style/Fill";
import Stroke from "ol/style/Stroke";

import { boundingExtent } from "ol/extent";

export default function MapView() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

console.log(locationsData);
console.log(locationsData.data.points_50km.length);

    const features = locationsData.data.points_50km.map((location) => {
      const [lon, lat] = location.geom.coordinates;
      return new Feature({
        geometry: new Point(fromLonLat([lon, lat])),
        name: location.name,
        place: location.place,
        distance: location.distance_km,
        
      });
    });

console.log("Features:", features.length);

const coordinates = locationsData.data.points_50km.map(location =>
  fromLonLat(location.geom.coordinates)
);

const extent = boundingExtent(coordinates);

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

map.getView().fit(extent, {
  padding: [50, 50, 50, 50],
  maxZoom: 11,
});

    return () => {
      map.setTarget(undefined);
    };
  }, []);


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
