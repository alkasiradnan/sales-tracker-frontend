import { useEffect, useState, useContext } from "react";
import Card from "../components/ui/Card";
import { api } from "../api/apiClient";
import { AuthContext } from "../auth/AuthProvider";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  const [myCalls, setMyCalls] = useState([]);
  const [followups, setFollowups] = useState([]);
  const [loading, setLoading] = useState(true);

  // Manager stats
  const [teamStats, setTeamStats] = useState([]);
  const [outcome, setOutcome] = useState({});

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [callsRes, followRes] = await Promise.all([
        api("/calls/me"),
        api("/calls/followups")
      ]);

      setMyCalls(callsRes.data || []);
      setFollowups(followRes.data || []);

      // Manager/ Admin KPIs
      if (user.role === "manager" || user.role === "admin") {
        const [ts, oc] = await Promise.all([
          api("/calls/team-stats"),
          api("/calls/outcome-distribution")
        ]);
        setTeamStats(ts.data || []);
        setOutcome(oc.data || {});
      }

      setLoading(false);
    } catch (err) {
      console.error("Dashboard load error", err);
    }
  };

  if (loading) return <div>Loading dashboard...</div>;

  // Get KPI counts
  const totalCalls = myCalls.length;
  const connected = myCalls.filter((c) => c.call_status === "connected").length;
  const followUpsCount = followups.length;
  const converted = myCalls.filter((c) => c.outcome === "converted").length;

  return (
    <div className="space-y-6">

      <h1 className="text-2xl font-semibold">Dashboard</h1>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <div className="text-sm text-gray-500">Total Calls</div>
          <div className="text-3xl font-bold">{totalCalls}</div>
        </Card>

        <Card>
          <div className="text-sm text-gray-500">Connected</div>
          <div className="text-3xl font-bold">{connected}</div>
        </Card>

        <Card>
          <div className="text-sm text-gray-500">Conversions</div>
          <div className="text-3xl font-bold">{converted}</div>
        </Card>

        <Card>
          <div className="text-sm text-gray-500">Follow-Ups Due</div>
          <div className="text-3xl font-bold">{followUpsCount}</div>
        </Card>
      </div>

      {/* FOLLOW-UP REMINDERS */}
      <Card>
        <h2 className="text-xl font-semibold mb-3">Follow-Ups Due</h2>

        {followups.length === 0 ? (
          <div className="text-gray-500 text-sm">No follow-ups due today.</div>
        ) : (
          <div className="space-y-3">
            {followups.map((f) => (
              <div
                key={f.id}
                className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg flex justify-between items-center"
              >
                <div>
                  <div className="font-medium">{f.client_name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    {f.phone}
                  </div>
                </div>
                <div className="text-sm">
                  Follow-Up:{" "}
                  <span className="font-medium">{f.next_follow_up_date}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* RECENT CALLS */}
      <Card>
        <h2 className="text-xl font-semibold mb-3">Recent Calls</h2>

        {myCalls.length === 0 ? (
          <div className="text-gray-500 text-sm">No calls logged yet.</div>
        ) : (
          <div className="space-y-3">
            {myCalls.slice(0, 5).map((c) => (
              <div
                key={c.id}
                className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border"
              >
                <div className="font-medium">{c.client_name}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Status: {c.call_status} • Outcome: {c.outcome}
                </div>
                {c.notes && (
                  <div className="text-xs text-gray-500 mt-1">"{c.notes}"</div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* MANAGER KPI SECTION */}
      {(user.role === "manager" || user.role === "admin") && (
        <Card>
          <h2 className="text-2xl font-semibold mb-4">Team Overview</h2>

          {/* TEAM KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
            <Card>
              <div className="text-sm text-gray-500">Total Team Calls</div>
              <div className="text-3xl font-bold">
                {teamStats.reduce((a, b) => a + Number(b.total_calls || 0), 0)}
              </div>
            </Card>

            <Card>
              <div className="text-sm text-gray-500">Connected</div>
              <div className="text-3xl font-bold">
                {teamStats.reduce(
                  (a, b) => a + Number(b.connected_calls || 0),
                  0
                )}
              </div>
            </Card>

            <Card>
              <div className="text-sm text-gray-500">Follow Ups</div>
              <div className="text-3xl font-bold">
                {teamStats.reduce(
                  (a, b) => a + Number(b.follow_ups || 0),
                  0
                )}
              </div>
            </Card>

            <Card>
              <div className="text-sm text-gray-500">Conversions</div>
              <div className="text-3xl font-bold">
                {teamStats.reduce(
                  (a, b) => a + Number(b.conversions || 0),
                  0
                )}
              </div>
            </Card>
          </div>

          {/* TEAM LIST */}
          <h3 className="text-lg font-semibold mb-3">Top Performers</h3>
          <table className="min-w-full bg-white dark:bg-gray-900">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Calls</th>
                <th className="px-4 py-2 text-left">Connected</th>
                <th className="px-4 py-2 text-left">Conversions</th>
              </tr>
            </thead>
            <tbody>
              {teamStats.map((s) => (
                <tr key={s.employee_id}>
                  <td className="px-4 py-2">{s.name}</td>
                  <td className="px-4 py-2">{s.total_calls}</td>
                  <td className="px-4 py-2">{s.connected_calls}</td>
                  <td className="px-4 py-2">{s.conversions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
