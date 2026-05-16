import { Pie } from "react-chartjs-2";

type StarredObject = {
  name: string;
  stars: number;
};

type StarredProps = {
  data: StarredObject[];
};

const Starred = ({ data }: StarredProps) => (
  <div role="img" aria-label="Stars per project chart">
    <Pie
      data={{
        labels: data.map((item) => item.name),
        datasets: [{ label: " Stars", data: data.map((item) => item.stars) }],
      }}
    />
  </div>
);

export default Starred;
