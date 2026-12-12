export default function StatCard({ title, value, description, icon: Icon, color = "#8B7CFF" }) {
  return (
    <article className="stat-card">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-400">{title}</span>
        <div className="icon-box" style={{ color, backgroundColor: `${color}18` }}>
          <Icon size={20} />
        </div>
      </div>
      <div className="mt-5">
        <h2 className="text-3xl font-bold text-white">{Number(value || 0).toLocaleString("ru-RU")}</h2>
        <p className="mt-2 text-xs text-slate-500">{description}</p>
      </div>
    </article>
  );
}