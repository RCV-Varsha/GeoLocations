import html2canvas from "html2canvas";

export async function captureMap() {
  const mapElement =
    document.getElementById("map-container");

  if (!mapElement) {
    throw new Error("Map not found");
  }

  const canvas = await html2canvas(mapElement);

  return canvas.toDataURL("image/png");
}