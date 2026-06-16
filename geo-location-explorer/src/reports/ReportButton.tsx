import { pdf } from "@react-pdf/renderer";
import LocationReport from "../reports/LocationReport";
import locationsData from "../data/locations.json";
import { captureMap } from "../utils/captureMap";

export default function ReportButton() {
  const points =
    locationsData.data.points_50km;

  const handleDownload = async () => {
    try {
      const mapImage = await captureMap();

      const blob = await pdf(
        <LocationReport
          points={points}
          mapImage={mapImage}
        />
      ).toBlob();

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "location-report.pdf";

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <button
      onClick={handleDownload}
      style={{
        position: "absolute",
        top: "20px",
        right: "20px",
        zIndex: 1000,
        padding: "10px 16px",
        backgroundColor: "white",
        border: "1px solid #ccc",
        borderRadius: "4px",
        cursor: "pointer",
      }}
    >
      Download Report
    </button>
  );
}