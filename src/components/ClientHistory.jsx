export default function ClientHistory({ history }) {
  if (!history?.length) {
    return (
      <div className="text-sm text-gray-500">
        No previous calls found for this client.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {history.slice(0, 5).map((h, i) => (
        <div key={i} className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
          <div className="text-sm font-medium">🗓 {h.created_at?.slice(0, 10)}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            Status: {h.call_status} • Outcome: {h.outcome}
          </div>
          {h.notes && (
            <div className="text-xs text-gray-500 mt-1">"{h.notes}"</div>
          )}
        </div>
      ))}
    </div>
  );
}
