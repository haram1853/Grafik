const API = "https://api.github.com";
let accessToken = "";

// Токен живёт только в памяти текущей вкладки.
export function setGitHubToken(token) {
  accessToken = token.trim();
}

async function githubRequest(endpoint) {
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  };

  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  const response = await fetch(`${API}${endpoint}`, { headers });
  const remaining = response.headers.get("X-RateLimit-Remaining");
  const reset = response.headers.get("X-RateLimit-Reset");

  if (response.status === 403 || response.status === 429) {
    if (remaining === "0" && reset) {
      throw new Error(
        `Лимит GitHub API исчерпан. Повторите после ${new Date(Number(reset) * 1000).toLocaleTimeString("ru-RU")}.`
      );
    }
    throw new Error("GitHub ограничил запросы. Попробуйте позже.");
  }

  if (response.status === 404) throw new Error("Пользователь или ресурс не найден.");
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || `Ошибка GitHub API: ${response.status}`);
  }
  return response.json();
}

export function getProfile(username) {
  return githubRequest(`/users/${encodeURIComponent(username)}`);
}

export function getEvents(username) {
  return githubRequest(
    `/users/${encodeURIComponent(username)}/events/public?per_page=100`
  );
}

export async function getMonthlyCommits(username) {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const since = start.toISOString().slice(0, 10);
  const until = now.toISOString().slice(0, 10);
  const q = encodeURIComponent(`author:${username} committer-date:${since}..${until}`);
  const result = await githubRequest(`/search/commits?q=${q}&per_page=1`);
  return result.total_count ?? 0;
}

export function analyzeEvents(events) {
  const daily = {};
  const repositories = {};
  let pullRequests = 0;
  let pushes = 0;
  let issues = 0;

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  for (const event of events) {
    const date = new Date(event.created_at);
    const repoName = event.repo?.name;

    if (date >= monthStart) {
      const key = date.toISOString().slice(0, 10);
      daily[key] = (daily[key] || 0) + 1;
      if (repoName) repositories[repoName] = (repositories[repoName] || 0) + 1;

      if (event.type === "PushEvent") pushes++;
      if (event.type === "PullRequestEvent" && event.payload?.action === "opened") pullRequests++;
      if (event.type === "IssuesEvent" && event.payload?.action === "opened") issues++;
    }
  }

  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const chart = Array.from({ length: daysInMonth }, (_, index) => {
    const day = String(index + 1).padStart(2, "0");
    const date = `${now.getFullYear()}-${month}-${day}`;
    return { date, count: daily[date] || 0 };
  });

  const topRepositories = Object.entries(repositories)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  return { chart, topRepositories, pullRequests, pushes, issues, totalEvents: events.length };
}

export async function getDashboardData(username) {
  const [profile, events, commits] = await Promise.all([
    getProfile(username),
    getEvents(username),
    getMonthlyCommits(username)
  ]);
  return { profile, events, commits, ...analyzeEvents(events) };
}