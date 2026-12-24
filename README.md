<p align="center">
  <img alt="" src="public/icon.svg" width="56" />
</p>
<h1 align="center">Profile Visualizer</h1>
<p align="center">
  Look up a GitHub user and see their languages, stars and topics as charts.
</p>
<p align="center">
  <a href="https://github-profiles-xi.vercel.app"><b>Open the site</b></a> ·
  <a href="https://geisiel.com"><b>Portfolio</b></a>
</p>

<p align="center">
  <img alt="A profile with its number of repositories and followers, above a chart of languages and a chart of stars per project" src="public/preview.png" width="720" />
</p>

Below the charts are the user's repositories, the most recently updated first, with links to the code and to the live site when there is one. Each profile has its own address, such as [/octocat](https://github-profiles-xi.vercel.app/octocat), so you can share it.

## Limits

- The charts use up to 30 public repositories. Someone with more than that gets a partial picture.
- Each repository counts once, under its main language, whatever its size.
- GitHub allows 60 requests an hour without signing in, and a profile takes three. That is about 20 profiles an hour for each internet connection. The "Rate Limit" link in the footer shows how much you have used.

## Tech stack

- [React](https://react.dev) 19 and TypeScript, built with [Vite](https://vite.dev)
- [Chart.js](https://www.chartjs.org) for the charts
- [styled-components](https://styled-components.com) for the styles, with Material UI icons

The browser asks the [GitHub API](https://docs.github.com/en/rest) directly, so there is no server and no key.

## Running it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/GeisielMelo/github-profiles.git
cd github-profiles
npm install
npm run dev
```

Then open <http://localhost:5173>.

## License

[MIT](LICENSE)
