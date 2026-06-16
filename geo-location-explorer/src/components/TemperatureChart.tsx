import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import type { ChartOptions } from "chart.js";

import { Line } from "react-chartjs-2";

import temperatureData from "../data/temperature.json";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function TemperatureChart() {
  const data = {
    labels: temperatureData.map((item) =>
      new Date(
        item.yearMonth + "-01"
      ).toLocaleString("default", {
        month: "short",
      })
    ),

    datasets: [
      {
        label: "Minimum Temperature (°C)",

        data: temperatureData.map(
          (item) => item.minTemperature
        ),

        borderColor: "#2563eb",

        backgroundColor:
          "rgba(37, 99, 235, 0.2)",

        pointBackgroundColor: "#2563eb",

        pointBorderColor: "#2563eb",

        pointRadius: 5,

        pointHoverRadius: 7,

        borderWidth: 3,

        tension: 0.3,
      },

      {
        label: "Maximum Temperature (°C)",

        data: temperatureData.map(
          (item) => item.maxTemperature
        ),

        borderColor: "#dc2626",

        backgroundColor:
          "rgba(220, 38, 38, 0.2)",

        pointBackgroundColor: "#dc2626",

        pointBorderColor: "#dc2626",

        pointRadius: 5,

        pointHoverRadius: 7,

        borderWidth: 3,

        tension: 0.3,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,

    maintainAspectRatio: false,

    plugins: {
      title: {
        display: true,
        text:
          "THIS SHOULD BE A LINE CHART",

        color: "#000",

        font: {
          size: 20,
        },
      },

      legend: {
        position: "top",

        labels: {
          color: "#000",

          font: {
            size: 14,
          },
        },
      },
    },

    scales: {
      x: {
        title: {
          display: true,
          text: "Month",
          color: "#000",
        },

        ticks: {
          color: "#000",

          font: {
            size: 12,
          },
        },

        grid: {
          color: "#d9d9d9",
        },
      },

      y: {
        title: {
          display: true,
          text: "Temperature (°C)",
          color: "#000",
        },

        ticks: {
          color: "#000",

          font: {
            size: 12,
          },
        },

        grid: {
          color: "#d9d9d9",
        },
      },
    },
  };

  return (
    <div
      id="temperature-chart"
      style={{
        width: "1400px",
        height: "700px",
        backgroundColor: "#ffffff",
        padding: "20px",
        border: "1px solid #cccccc",
      }}
    >
      <Line
        data={data}
        options={options}
      />
    </div>
  );
}