import { Github, RefreshCw } from "lucide-react";

export default function Header({ username, onRefresh, loading }) {
  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-3">
          <div className="logo-box"><Github size={23} /></div>
          <h1 className="text-2xl font-bold text-white">Grafik</h1>
        </div>
        <p className="mt-2 text-sm text-slate-500">GitHub Activity Dashboard</p>
      </div>
      <div className="flex items-center gap-3">
        {username && <span className="text-sm text-slate-300">@{username}</span>}
        {username && (
          <button onClick={onRefresh} disabled={loading} className="action-button">
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Обновить
          </button>
        )}
      </div>
    </header>
  );
}