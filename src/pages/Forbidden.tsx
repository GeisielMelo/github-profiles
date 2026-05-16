import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFetchData } from "../hooks/useFetchData";
import { githubApi } from "../services/github";
import type { GitHubRateLimit } from "../types/github";
import Footer from "../components/footer/Footer";
import { Skeleton } from "../components/ui/Skeleton";

const Forbidden = () => {
  const navigate = useNavigate();
  const { data, error, loading } = useFetchData<GitHubRateLimit>(githubApi.rateLimit());

  useEffect(() => {
    if (error) navigate("/404");
  }, [error, navigate]);

  const percentage = data
    ? Math.floor(
        ((data.resources.core.limit - data.resources.core.remaining) /
          data.resources.core.limit) *
          100,
      )
    : 0;
  const isLimitReached = percentage > 95;

  return (
    <>
      <section className="flex h-[calc(100dvh-50px)] flex-col items-center justify-center">
        {loading ? (
          <div className="w-full max-w-[500px] p-8">
            <Skeleton aria-label="Loading rate limit" className="h-[200px] w-full" />
          </div>
        ) : (
          <div className="flex w-full max-w-[500px] flex-col items-center p-8">
            <div className="w-full max-w-[clamp(100px,10vw,200px)]">
              <img
                src="/github.svg"
                alt="GitHub Logo"
                width="200"
                height="200"
                className="w-full"
              />
            </div>
            {isLimitReached ? (
              <>
                <h1 className="text-fg my-8 text-center font-sans text-[clamp(20px,8vw,2.5rem)] font-medium">
                  Ops!
                </h1>
                <p className="text-fg my-1 text-center font-sans text-[clamp(12px,5vw,1rem)] font-normal">
                  It appears that you have reached the request limit.
                </p>
                <p className="text-fg my-1 text-center font-sans text-[clamp(12px,5vw,1rem)] font-normal">
                  Wait a few minutes and try again.
                </p>
                <p className="text-fg my-1 text-center font-sans text-[clamp(12px,5vw,1rem)] font-normal">
                  Request consumption: {percentage}%
                </p>
              </>
            ) : (
              <>
                <h1 className="text-fg my-8 text-center font-sans text-[clamp(20px,8vw,2.5rem)] font-medium">
                  Request Limit
                </h1>
                <p className="text-fg my-1 text-center font-sans text-[clamp(12px,5vw,1rem)] font-normal">
                  Here, you can check your current request limit.
                </p>
                <p className="text-fg my-1 text-center font-sans text-[clamp(12px,5vw,1rem)] font-normal">
                  Request consumption: <span className="text-accent-soft">{percentage}%</span>
                </p>
              </>
            )}
            <p className="my-1 text-center">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="text-accent-soft font-sans underline-offset-2 hover:underline"
              >
                Go back to home.
              </button>
            </p>
          </div>
        )}
      </section>
      <Footer />
    </>
  );
};

export default Forbidden;
