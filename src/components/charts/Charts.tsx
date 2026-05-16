import { lazy, Suspense, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "chart.js/auto";
import { useFetchData } from "../../hooks/useFetchData";
import { githubApi } from "../../services/github";
import type { GitHubRepo } from "../../types/github";
import ChartsSkeleton from "./ChartsSkeleton";

const Languages = lazy(() => import("./Languages"));
const Topics = lazy(() => import("./Topics"));
const Starred = lazy(() => import("./Starred"));

const Charts = () => {
  const navigate = useNavigate();
  const { user } = useParams<{ user: string }>();
  const { data, error, loading } = useFetchData<GitHubRepo[]>(githubApi.repos(user ?? ""));

  useEffect(() => {
    if (!error) return;
    if (error.status === 404) navigate("/404");
    if (error.status === 403) navigate("/403");
  }, [error, navigate]);

  if (loading || !data) {
    return (
      <section className="flex flex-col items-center justify-center bg-white">
        <ChartsSkeleton />
      </section>
    );
  }

  const topics: string[] = [];
  const languages: string[] = [];
  const starred: { name: string; stars: number }[] = [];

  data.forEach((repo) => {
    repo.topics.forEach((topic) => topics.push(topic));
    languages.push(repo.language ?? "Other");
    if (repo.stargazers_count !== 0) {
      starred.push({ name: repo.name, stars: repo.stargazers_count });
    }
  });

  return (
    <section className="flex flex-col items-center justify-center bg-white">
      <div className="flex w-full max-w-[800px] flex-col items-center justify-center p-5">
        <div className="flex w-full max-w-[700px] flex-wrap items-center justify-center gap-5">
          <div className="w-full max-w-full rounded-lg bg-white p-5 shadow-[0_0_4px_2px_hsl(0_0%_0%/0.2)] md:max-w-[340px]">
            <h2 className="font-display mb-2.5 overflow-hidden text-center text-lg font-bold tracking-tight text-ellipsis whitespace-nowrap">
              Most Used Languages
            </h2>
            <Suspense fallback={<ChartsSkeleton />}>
              <Languages data={languages} />
            </Suspense>
          </div>
          <div className="w-full max-w-full rounded-lg bg-white p-5 shadow-[0_0_4px_2px_hsl(0_0%_0%/0.2)] md:max-w-[340px]">
            <h2 className="font-display mb-2.5 overflow-hidden text-center text-lg font-bold tracking-tight text-ellipsis whitespace-nowrap">
              Star per Project
            </h2>
            <Suspense fallback={<ChartsSkeleton />}>
              <Starred data={starred} />
            </Suspense>
          </div>
        </div>
        <div className="my-5 w-full max-w-[700px] rounded-lg bg-white p-2.5 shadow-[0_0_4px_2px_hsl(0_0%_0%/0.2)]">
          <h2 className="font-display mb-2.5 overflow-hidden text-center text-lg font-bold tracking-tight text-ellipsis whitespace-nowrap">
            Most Used Topic
          </h2>
          <Suspense fallback={<ChartsSkeleton />}>
            <Topics data={topics} />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

export default Charts;
