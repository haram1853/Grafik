import { GitBranch } from "lucide-react";

export default function TopRepositories({ repositories = [] }) {
  return (
    <section className="panel">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="section-title">Топ репозиториев</h2>
        <GitBranch className="text-violet-400" />
      </div>
      {repositories.length === 0 ? (
        <p className="text-sm text-slate-500">Пока нет данных о репозиториях.</p>
      ) : (
        <div className="space-y-5">
          {repositories.map((repo, index) => {
            const max = repositories[0].count || 1;
            return (
              <div key={repo.name}>
                <div className="mb-2 flex justify-between gap-3">
                  <a href={`https://github.com/${repo.name}`} target="_blank" rel="noreferrer"
                    className="truncate text-sm text-slate-200 hover:text-violet-400">
                    {index + 1}. {repo.name}
                  </a>
                  <span className="text-sm text-slate-400">{repo.count}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${(repo.count / max) * 100}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}