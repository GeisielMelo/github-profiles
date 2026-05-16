import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Briefcase, MapPin, CalendarDays, AtSign, Building2 } from "lucide-react";
import { TwitterIcon } from "../ui/icons/TwitterIcon";
import { useFetchData } from "../../hooks/useFetchData";
import { githubApi } from "../../services/github";
import type { GitHubUser } from "../../types/github";
import { TimeFormatter } from "../../utils/TimeFormatter";
import { UrlFormatter } from "../../utils/UrlFormatter";
import UserSkeleton from "./UserSkeleton";

const User = () => {
  const navigate = useNavigate();
  const { user } = useParams<{ user: string }>();
  const { data, error, loading } = useFetchData<GitHubUser>(githubApi.user(user ?? ""));

  useEffect(() => {
    if (!error) return;
    if (error.status === 404) navigate("/404");
    if (error.status === 403) navigate("/403");
  }, [error, navigate]);

  return (
    <section id="top" className="flex h-dvh flex-col items-center justify-center px-4">
      {loading || !data ? (
        <UserSkeleton />
      ) : (
        <div className="flex w-full max-w-[500px] flex-col items-center justify-center">
          <div className="border-accent mb-6 flex h-[150px] w-[150px] items-center justify-center rounded-full border-[0.5rem]">
            <img
              src={data.avatar_url}
              alt={`${data.login}'s avatar`}
              width="150"
              height="150"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full rounded-full align-middle"
            />
          </div>
          <h1 className="text-fg mb-2.5 overflow-hidden font-sans text-[clamp(20px,8vw,2.5rem)] font-bold tracking-tight text-ellipsis whitespace-nowrap">
            {data.name ?? data.login}
          </h1>
          <a
            href={data.blog ? UrlFormatter(data.blog) : data.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent font-sans first-letter:text-sm first-letter:uppercase"
          >
            @{data.login}
          </a>

          <ul className="flex flex-wrap justify-center font-sans text-sm">
            {data.company && (
              <li className="text-fg-muted flex items-center gap-1.5 p-2.5">
                <Briefcase size={16} aria-hidden="true" />
                {data.company}
              </li>
            )}
            {data.location && (
              <li className="text-fg-muted flex items-center gap-1.5 p-2.5">
                <MapPin size={16} aria-hidden="true" />
                {data.location}
              </li>
            )}
            {data.created_at && (
              <li className="text-fg-muted flex items-center gap-1.5 p-2.5">
                <CalendarDays size={16} aria-hidden="true" />
                Joined at {TimeFormatter(data.created_at)}
              </li>
            )}
            {data.twitter_username && (
              <li className="text-fg-muted flex items-center gap-1.5 p-2.5">
                <TwitterIcon size={16} aria-hidden="true" />
                {data.twitter_username}
              </li>
            )}
            {data.email && (
              <li className="text-fg-muted flex items-center gap-1.5 p-2.5">
                <AtSign size={16} aria-hidden="true" />
                {data.email}
              </li>
            )}
            {data.hireable && (
              <li className="text-fg-muted flex items-center gap-1.5 p-2.5">
                <Building2 size={16} aria-hidden="true" />
                Open To Work!
              </li>
            )}
          </ul>

          {data.bio && (
            <p className="text-fg-muted w-full max-w-[500px] p-2.5 text-center font-sans text-sm break-words">
              {data.bio}
            </p>
          )}

          <div className="my-5 flex w-full flex-wrap justify-center">
            <div className="bg-surface shadow-card mx-2.5 flex w-full max-w-[100px] flex-col items-center justify-center rounded-lg p-5 sm:max-w-[120px]">
              <h2 className="text-fg font-display mb-2.5 text-base">{data.public_repos}</h2>
              <p className="text-fg-muted font-sans text-sm">Repositories</p>
            </div>
            <div className="bg-surface shadow-card mx-2.5 flex w-full max-w-[100px] flex-col items-center justify-center rounded-lg p-5 sm:max-w-[120px]">
              <h2 className="text-fg font-display mb-2.5 text-base">{data.followers}</h2>
              <p className="text-fg-muted font-sans text-sm">Followers</p>
            </div>
            <div className="bg-surface shadow-card mx-2.5 flex w-full max-w-[100px] flex-col items-center justify-center rounded-lg p-5 sm:max-w-[120px]">
              <h2 className="text-fg font-display mb-2.5 text-base">{data.following}</h2>
              <p className="text-fg-muted font-sans text-sm">Following</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default User;
