
import LocationInfoPanel from "./components/LocationInfoPanel";
import MapView from "./components/MapView";
import TemperatureChart from "./components/TemperatureChart";
import ReportButton from "./reports/ReportButton";

function App() {
  return (
    <>
    
      <ReportButton />
      <MapView />
      <LocationInfoPanel />
      <TemperatureChart />
    </>
  );
}

export default App;