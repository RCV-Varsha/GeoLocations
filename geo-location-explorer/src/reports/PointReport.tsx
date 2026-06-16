import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 20,
  },

  title: {
    fontSize: 20,
    marginBottom: 20,
  },

  mapImage: {
    width: 250,
    height: 250,
    marginBottom: 10,
  },

  detail: {
    fontSize: 12,
    marginBottom: 4,
  },
});

interface PointData {
  name: string;
  place: string;
  distance_km: string;
  geom: {
    coordinates: number[];
  };
}

interface Props {
  points: PointData[];
  images: string[];
}

export default function PointReport({
  points,
  images,
}: Props) {
  return (
    <Document>

      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>
          Location Report
        </Text>

        <Text>
          Total Locations: {points.length}
        </Text>
      </Page>

      {points.map((point, index) => (
        <Page
          key={index}
          size="A4"
          style={styles.page}
        >
          <Image
            src={images[index]}
            style={styles.mapImage}
          />

          <Text style={styles.detail}>
            Name: {point.name}
          </Text>

          <Text style={styles.detail}>
            Place: {point.place}
          </Text>

          <Text style={styles.detail}>
            Distance: {point.distance_km} km
          </Text>

          <Text style={styles.detail}>
            Latitude: {point.geom.coordinates[1]}
          </Text>

          <Text style={styles.detail}>
            Longitude: {point.geom.coordinates[0]}
          </Text>
        </Page>
      ))}
    </Document>
  );
}