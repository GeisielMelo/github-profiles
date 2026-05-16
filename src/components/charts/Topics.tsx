import { Bar } from "react-chartjs-2";

type TopicsProps = {
  data: string[];
};

const Topics = ({ data }: TopicsProps) => {
  const unique = [...new Set(data)];
  const chartData = unique.map((topic) => ({
    topic,
    uses: data.reduce((acc, item) => (item === topic ? acc + 1 : acc), 0),
  }));

  return (
    <div role="img" aria-label="Most used topics chart">
      <Bar
        data={{
          labels: chartData.map((item) => item.topic),
          datasets: [{ label: " Uses", data: chartData.map((item) => item.uses) }],
        }}
        options={{
          scales: {
            x: {
              display: false,
            },
          },
        }}
      />
    </div>
  );
};

export default Topics;
