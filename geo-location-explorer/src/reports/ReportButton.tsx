import { pdf } from "@react-pdf/renderer";
import LocationReport from "../reports/LocationReport";
import { useLocations }from "../context/LocationContext";
import { captureMap } from "../utils/captureMap";
import { captureChart } from "../utils/captureChart";
export default function ReportButton() {

    const { points } =useLocations();

  const handleDownload = async () => {
    try {
      const mapImage = await captureMap();
      const chartImage =
  await captureChart();
      const blob = await pdf(
        <LocationReport
  points={points}
  mapImage={mapImage}
  chartImage={chartImage}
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