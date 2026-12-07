export function StatusBadge({ status }: { status: String }) {

  
  const statusClasses: Record<string, string> = {
    Published: "status-badge is-green",
    Draft: "status-badge is-gray",
    "Low Stock": "status-badge is-orange",
    Scheduled: "status-badge is-blue",
    High: "status-badge is-orange",
    Medium: "status-badge is-blue",
    New: "status-badge is-green",
  };

  const className = statusClasses[`${status}`] ?? "status-badge";

  return <span className={className}>{status}</span>;
}
