import { Doughnut } from "react-chartjs-2";

type LanguagesProps = {
  data: string[];
};

const Languages = ({ data }: LanguagesProps) => {
  const unique = [...new Set(data)];
  const chartData = unique.map((language) => ({
    language,
    uses: data.reduce((acc, item) => (item === language ? acc + 1 : acc), 0),
  }));

  return (
    <div role="img" aria-label="Most used languages chart">
      <Doughnut
        data={{
          labels: chartData.map((item) => item.language),
          datasets: [{ label: " Uses", data: chartData.map((item) => item.uses) }],
        }}
      />
    </div>
  );
};

export default Languages;
