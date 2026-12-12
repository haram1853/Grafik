import { useState } from "react";
import {
  GitCommitHorizontal, GitPullRequest, Activity, FolderGit2,
  Github, Search, LockKeyhole
} from "lucide-react";
import { getDashboardData, setGitHubToken } from "./services/github";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import ActivityChart from "./components/ActivityChart";
import TopRepositories from "./components/TopRepositories";
import RecentActivity from "./components/RecentActivity";

export default function App() {
  const [username, setUsername] = useState("");
  const [token, setToken] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadDashboard(name = username) {
    const cleanName = name.trim();
    if (!cleanName) {
      setError("Введите GitHub username.");
      return;
    }
    setLoading(true);
    setError("");
    setGitHubToken(token);

    try {
      const dashboard = await getDashboardData(cleanName);
      setUsername(cleanName);
      setData(dashboard);
    } catch (err) {
      setError(err.message || "Не удалось загрузить данные.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen">
      <div className="dashboard-container">
        <Header username={data?.profile?.login} loading={loading} onRefresh={() => loadDashboard()} />

        {!data && (
          <section className="search-panel">
            <div className="mb-7 text-center">
              <div className="search-logo"><Github size={35} /></div>
              <h2 className="mt-4 text-2xl font-bold text-white">GitHub Activity</h2>
              <p className="mt-2 text-sm text-slate-400">Введи username, чтобы увидеть статистику.</p>
            </div>

            <form onSubmit={event => { event.preventDefault(); loadDashboard(); }} className="space-y-3">
              <label className="field-label" htmlFor="username">GitHub username</label>
              <input id="username" value={username} onChange={e => setUsername(e.target.value)}
                placeholder="например, torvalds" className="input-field" autoComplete="username" />

              <label className="field-label flex items-center gap-2" htmlFor="token">
                <LockKeyhole size={14} /> Personal Access Token (необязательно)
              </label>
              <input id="token" type="password" value={token} onChange={e => setToken(e.target.value)}
                placeholder="github_pat_..." className="input-field" autoComplete="off" />
              <p className="text-xs text-slate-500">
                Для публичной статистики токен необязателен. Токен не сохраняется после перезагрузки вкладки.
              </p>
              <button type="submit" disabled={loading} className="primary-button w-full">
                <Search size={17} /> {loading ? "Загрузка..." : "Открыть Dashboard"}
              </button>
            </form>
            {error && <p role="alert" className="error-message mt-4">{error}</p>}
          </section>
        )}

        {data && (
          <>
            <section className="profile-panel">
              <div className="flex items-center gap-4">
                <img src={data.profile.avatar_url} alt="" className="profile-avatar" />
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-white">{data.profile.name || data.profile.login}</h2>
                  <a href={data.profile.html_url} target="_blank" rel="noreferrer" className="text-sm text-violet-400">
                    @{data.profile.login}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">{data.profile.public_repos} публичных репозиториев</p>
                </div>
              </div>
              {data.profile.bio && <p className="mt-4 text-sm text-slate-400">{data.profile.bio}</p>}
            </section>

            <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard title="Коммиты за месяц" value={data.commits} description="GitHub Commit Search" icon={GitCommitHorizontal} />
              <StatCard title="Pull Requests" value={data.pullRequests} description="Созданные PR в событиях" icon={GitPullRequest} color="#55D69E" />
              <StatCard title="Push Events" value={data.pushes} description="Публичные события Push" icon={Activity} color="#38BDF8" />
              <StatCard title="Issues" value={data.issues} description="Открытые Issues в событиях" icon={FolderGit2} color="#F6B95B" />
            </section>

            <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
              <div className="xl:col-span-2"><ActivityChart data={data.chart} /></div>
              <TopRepositories repositories={data.topRepositories} />
            </section>
            <section className="mt-5"><RecentActivity events={data.events} /></section>
            <p className="mt-8 text-center text-xs text-slate-600">
              GitHub REST API · Публичная активность, не история входов в аккаунт.
            </p>
            {error && <p role="alert" className="error-message mt-4">{error}</p>}
            <button onClick={() => { setData(null); setError(""); setToken(""); setGitHubToken(""); }}
              className="mt-6 text-sm text-slate-500 hover:text-white">
              ← Сменить аккаунт
            </button>
          </>
        )}
      </div>
    </main>
  );
}