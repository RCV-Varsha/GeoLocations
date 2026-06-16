import html2canvas from "html2canvas";

export async function captureChart() {

  const chart =
    document.getElementById(
      "temperature-chart"
    );

  if (!chart) {
    throw new Error(
      "Chart not found"
    );
  }

 const canvas = await html2canvas(chart, {
  scale: 3,
  backgroundColor: "#ffffff",
});

  return canvas.toDataURL(
    "image/png"
  );
}