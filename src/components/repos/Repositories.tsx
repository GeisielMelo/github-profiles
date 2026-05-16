import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ExternalLink, Star } from "lucide-react";
import { GithubIcon } from "../ui/icons/GithubIcon";
import { useFetchData } from "../../hooks/useFetchData";
import { githubApi } from "../../services/github";
import type { GitHubRepo } from "../../types/github";
import RepositoriesSkeleton from "./RepositoriesSkeleton";

const Repositories = () => {
  const navigate = useNavigate();
  const { user } = useParams<{ user: string }>();
  const [maxCards, setMaxCards] = useState(9);
  const { data, error, loading } = useFetchData<GitHubRepo[]>(
    githubApi.reposByPushed(user ?? ""),
  );

  useEffect(() => {
    if (error) navigate("/");
  }, [error, navigate]);

  const handleDeployUrl = (url: string) => {
    const normalized = /^(https?|ftp):\/\//.test(url) ? url : `https://${url}`;
    window.open(normalized, "_blank", "noopener,noreferrer");
  };

  const visibleRepos = data?.filter((repo) => !repo.archived) ?? [];

  return (
    <section className="flex flex-col items-center justify-center bg-white p-2.5 sm:p-5">
      {loading || !data ? (
        <RepositoriesSkeleton />
      ) : (
        <div className="flex w-full max-w-[1300px] flex-wrap justify-center">
          {visibleRepos.slice(0, maxCards).map((repo) => (
            <article
              key={repo.id}
              className="relative m-2.5 w-full max-w-full rounded-lg p-5 pb-12 shadow-[0_1px_5px_rgb(2_12_27/0.7)] sm:max-w-[350px]"
            >
              <header className="flex justify-between">
                <h2 className="overflow-hidden font-display text-lg font-bold tracking-tight text-ellipsis whitespace-nowrap">
                  {repo.name}
                </h2>
                <div className="flex gap-1">
                  {repo.homepage && (
                    <button
                      type="button"
                      aria-label={`Open ${repo.name} deploy`}
                      onClick={() => handleDeployUrl(repo.homepage!)}
                      className="text-fg-subtle hover:text-fg-subtle-hover transition-colors"
                    >
                      <ExternalLink size={18} aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label={`Open ${repo.name} on GitHub`}
                    onClick={() =>
                      window.open(repo.html_url, "_blank", "noopener,noreferrer")
                    }
                    className="text-fg-subtle hover:text-fg-subtle-hover transition-colors"
                  >
                    <GithubIcon size={18} aria-hidden="true" />
                  </button>
                </div>
              </header>
              <p className="text-fg-subtle mt-7 mb-2.5 font-sans text-sm">
                {repo.description}
              </p>
              <footer className="text-fg-subtle-hover absolute bottom-5 flex w-[calc(100%-2.5rem)] items-center justify-between font-display text-sm">
                <span>{repo.language}</span>
                <span className="flex items-center justify-center gap-1.5">
                  {repo.stargazers_count}
                  <Star size={14} aria-hidden="true" />
                </span>
              </footer>
            </article>
          ))}
        </div>
      )}
      {!loading && data && (
        <>
          {maxCards < visibleRepos.length ? (
            <button
              type="button"
              onClick={() => setMaxCards(maxCards + 3)}
              className="hover:text-accent m-5 rounded-lg px-5 py-2.5 shadow-[0_1px_5px_rgb(2_12_27/0.7)] transition-all hover:shadow-[0_1px_5px_rgb(0_102_255/0.7)]"
            >
              See More
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMaxCards(6)}
              className="hover:text-accent m-5 rounded-lg px-5 py-2.5 shadow-[0_1px_5px_rgb(2_12_27/0.7)] transition-all hover:shadow-[0_1px_5px_rgb(0_102_255/0.7)]"
            >
              Show Less
            </button>
          )}
        </>
      )}
    </section>
  );
};

export default Repositories;
