import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function WorkoutChart({ workouts }) {
  const data = {
    labels: workouts.map((workout) => workout.exercise),
    datasets: [
      {
        label: "Calories Burned",
        data: workouts.map((workout) => workout.calories),
      },
    ],
  };

  return <Bar data={data} />;
}

export default WorkoutChart;