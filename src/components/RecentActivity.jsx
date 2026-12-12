import { Activity } from "lucide-react";

export default function RecentActivity({ events = [] }) {
  return (
    <section className="panel">
      <div className="mb-5 flex items-center gap-2">
        <Activity className="text-violet-400" />
        <h2 className="section-title">Последняя активность</h2>
      </div>
      {events.length === 0 ? (
        <p className="text-sm text-slate-500">Нет доступных событий.</p>
      ) : (
        <div className="space-y-4">
          {events.slice(0, 8).map(event => (
            <div key={event.id} className="flex items-start gap-3 border-b border-white/5 pb-3">
              <div className="activity-dot" />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-200">{event.type.replace("Event", "")}</p>
                <p className="mt-1 truncate text-xs text-slate-500">{event.repo?.name || "GitHub"}</p>
              </div>
              <span className="whitespace-nowrap text-xs text-slate-500">
                {new Date(event.created_at).toLocaleDateString("ru-RU")}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}