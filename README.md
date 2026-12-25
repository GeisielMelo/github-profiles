<p align="center">
  <img alt="" src="src/app/icon.svg" width="56" />
</p>
<h1 align="center">GitHub Profiles</h1>
<p align="center">
  Look up any GitHub user and see their activity, languages, stars and repositories on one page.
</p>
<p align="center">
  <a href="https://github-profiles-xi.vercel.app"><b>Open the site</b></a> ·
  <a href="https://geisiel.com"><b>Portfolio</b></a>
</p>

<p align="center">
  <img alt="A profile page with a grade, totals for stars, commits and pull requests, a year of contributions, and charts of languages, topics and stars" src="public/preview.png" width="720" />
</p>

## What you see

| Page    | What it shows                                                                                                                                                                              |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Home    | Search with suggestions as you type, the most followed developers, popular repositories updated this week and a few suggested profiles                                                     |
| Profile | The user's README, a grade with the totals behind it, a year of contributions with streaks and busiest weekdays, charts, pinned repositories, recent activity, organizations and followers |

At the end of a profile, you can filter the repository list by language and type, and sort it by stars, forks or date. Each profile has its own address, such as [/octocat](https://github-profiles-xi.vercel.app/octocat), so you can share it.

## How it works

The server asks GitHub for the data and sends the finished page, so the access token never reaches the browser. Profile and home page data is reused for 5 minutes to 1 hour, depending on what it is. Repeat visits then use up less of GitHub's request limit.

The grade goes from S (best) to C. Stars count the most, followed by pull requests and then commits. Issues, reviews, followers and repositories contributed to count less.

You don't need an account, and the project has no database. Your browser keeps the last six profiles you picked from the search suggestions.

## Limits

- The languages, topics and stars charts and the repository list cover the 100 most recently updated public repositories.
- The languages chart counts repositories by their main language, not lines of code.
- When GitHub's request limit runs out, profiles that nobody opened recently won't load until it resets.

## Tech stack

| Technology              | Used for                                              |
| ----------------------- | ----------------------------------------------------- |
| Next.js 16 and React 19 | Building pages on the server, where the token is kept |
| GitHub GraphQL API      | Contributions, pinned repositories and totals         |
| GitHub REST API         | Everything else                                       |
| Chart.js                | Languages, topics and stars charts                    |
| Tailwind CSS 4          | Styles, including the light and dark themes           |

## Running it

You need Node.js 20.9 or newer and a [GitHub personal access token](https://github.com/settings/tokens/new) with the `public_repo` and `read:user` scopes.

```bash
git clone https://github.com/GeisielMelo/github-profiles.git
cd github-profiles
npm install
cp .env.example .env.local
```

Put your token in `GITHUB_TOKEN` inside `.env.local`, then start the site at `http://localhost:3000`:

```bash
npm run dev
```

## Credits

The grade is based on the formula from [github-readme-stats](https://github.com/anuraghazra/github-readme-stats).

## License

[MIT](LICENSE)
