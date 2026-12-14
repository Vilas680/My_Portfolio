import { createServerFn } from "@tanstack/react-start";

const GITHUB_USER = "Vilas680";
const CACHE_MS = 10 * 60 * 1000;
let cache = { at: 0, data: null };

export const listGithubRepos = createServerFn({ method: "GET" }).handler(async () => {
  if (cache.data && Date.now() - cache.at < CACHE_MS) return cache.data;

  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
    { headers: { Accept: "application/vnd.github+json", "User-Agent": "vilas-bamanavat-portfolio" } }
  );

  if (!response.ok) return cache.data || [];

  const repos = await response.json();
  const data = repos
    .filter((repo) => !repo.fork && !repo.archived)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      updated: repo.updated_at,
    }));

  cache = { at: Date.now(), data };
  return data;
});