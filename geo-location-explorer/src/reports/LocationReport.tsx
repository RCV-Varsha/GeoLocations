import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";



const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: "Helvetica",
  },

  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 15,
    fontWeight: "bold",
  },

  subHeading: {
    fontSize: 16,
    marginBottom: 10,
    fontWeight: "bold",
  },

  description: {
    fontSize: 11,
    lineHeight: 1.5,
    marginBottom: 15,
    textAlign: "justify",
  },

  heading: {
    fontSize: 24,
    marginBottom: 20,
  },

  field: {
    fontSize: 12,
    marginBottom: 8,
  },

  mapImage: {
    width: "100%",
    height: 350,
    marginBottom: 15,
  },

  overviewBox: {
    marginTop: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#d3d3d3",
  },

  table: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#000",
    width: "100%",
    fontSize:10
  },

  headerRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    paddingVertical: 6,
    backgroundColor: "#f5f5f5",
  },

  row: {
    flexDirection: "row",
    minHeight: 22,
    paddingVertical: 2,
  },

  cellNo: {
    width: "5%",
    paddingHorizontal: 4,
    fontSize: 8,
  },

  cellName: {
    width: "25%",
    paddingHorizontal: 4,
    fontSize: 10,
  },

  cellPlace: {
    width: "15%",
    paddingHorizontal: 4,
    fontSize: 10,
  },

  cellDistance: {
    width: "15%",
    paddingHorizontal: 4,
    fontSize: 10,
  },

  cellCoordinate: {
    width: "20%",
    paddingHorizontal: 4,
    fontSize: 10,
  },

  pageNumber: {
    position: "absolute",
    bottom: 15,
    right: 20,
    fontSize: 10,
  },
});

interface Props {
  points: any[];
   mapImage: string;
   chartImage: string;
}

export default function LocationReport({ points , mapImage,chartImage}: Props) {
  const cities = points.filter(
  p => p.place === "city"
).length;

const towns = points.filter(
  p => p.place === "town"
).length;

const villages = points.filter(
  p => p.place === "village"
).length;

const suburbs = points.filter(
  p => p.place === "suburb"
).length;

const localities = points.filter(
  p => p.place === "locality"
).length;

const avgDistance =
  (
    points.reduce(
      (sum, p) =>
        sum + Number(p.distance_km),
      0
    ) / points.length
  ).toFixed(2);

const rowsPerPage = 30;

const pages = [];

for (
  let i = 0;
  i < points.length;
  i += rowsPerPage
) {
  pages.push(
    points.slice(i, i + rowsPerPage)
  );
}

return (
  <Document>

    {/* Page 1 */}
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>
        Location Analysis Report
      </Text>

      <Text style={styles.description}>
        This report presents a geospatial analysis of locations
        identified within a 50 km radius of the Area of Interest.
        The analysis includes a visual representation of all
        mapped locations, summary statistics, and a detailed
        tabular listing of every identified point with its
        corresponding attributes and coordinates.
      </Text>

      <Image
        src={mapImage}
        style={styles.mapImage}
      />

      <View style={{ marginTop: 10 }}>
        <Text>
          Generated: {new Date().toLocaleDateString()}
        </Text>

        <Text>
          Total Locations: {points.length}
        </Text>

        <Text>
          Cities: {cities}
        </Text>

        <Text>
          Towns: {towns}
        </Text>

        <Text>
          Villages: {villages}
        </Text>

        <Text>
          Suburbs: {suburbs}
        </Text>

        <Text>
          Localities: {localities}
        </Text>

        <Text>
          Average Distance: {avgDistance} km
        </Text>
      </View>

      <Text
        fixed
        style={{
          position: "absolute",
          bottom: 15,
          right: 20,
          fontSize: 10,
        }}
        render={({ pageNumber, totalPages }) =>
          `Page ${pageNumber} of ${totalPages}`
        }
      />
    </Page>

 {/* Chart-Bar Chart */}
<Page
  size="A4"
  style={styles.page}
>
  <Text style={styles.title}>
    Temperature Analysis
  </Text>

<Text style={styles.description}>
  The following chart illustrates the monthly minimum and
  maximum temperature distribution for the selected study
  area during the year 1994. The visualization highlights
  seasonal temperature variability and provides an overview
  of climatic conditions observed throughout the year.
</Text>

  <Image
    src={chartImage}
    style={{
      width: "100%",
      height: 450,
      marginTop: 15,
    }}
  />

  <Text
    fixed
    style={{
      position: "absolute",
      bottom: 15,
      right: 20,
      fontSize: 10,
    }}
    render={({ pageNumber, totalPages }) =>
      `Page ${pageNumber} of ${totalPages}`
    }
  />
</Page>

    {/* Table Pages */}
    {pages.map((pageRows, pageIndex) => (
      <Page
        key={pageIndex}
        size="A4"
        style={styles.page}
      >
        <Text style={styles.subHeading}>
          Location Details
        </Text>

        <View style={styles.table}>

          <View style={styles.headerRow}>
            <Text style={styles.cellNo}>#</Text>

            <Text style={styles.cellName}>
              Name
            </Text>

            <Text style={styles.cellPlace}>
              Place
            </Text>

            <Text style={styles.cellDistance}>
              Distance
            </Text>

            <Text style={styles.cellCoordinate}>
              Latitude
            </Text>

            <Text style={styles.cellCoordinate}>
              Longitude
            </Text>
          </View>

          {pageRows.map((point, index) => (
            <View
              key={index}
              style={styles.row}
            >
              <Text style={styles.cellNo}>
                {pageIndex * 35 + index + 1}
              </Text>

              <Text style={styles.cellName}>
                {point.name}
              </Text>

              <Text style={styles.cellPlace}>
                {point.place}
              </Text>

              <Text style={styles.cellDistance}>
                {point.distance_km}
              </Text>

              <Text style={styles.cellCoordinate}>
                {point.geom.coordinates[1]}
              </Text>

              <Text style={styles.cellCoordinate}>
                {point.geom.coordinates[0]}
              </Text>
            </View>
          ))}

        </View>

        <Text
          fixed
          style={{
            position: "absolute",
            bottom: 15,
            right: 20,
            fontSize: 10,
          }}
          render={({ pageNumber, totalPages }) =>
            `Page ${pageNumber} of ${totalPages}`
          }
        />
      </Page>
    ))}

  </Document>
);
   
}