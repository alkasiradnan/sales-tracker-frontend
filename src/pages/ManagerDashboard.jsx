import { useEffect, useState } from "react";
import { api } from "../api/apiClient";
import Card from "../components/ui/Card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#64748b'];

export default function ManagerDashboard() {
  const [stats, setStats] = useState([]);
  const [outcome, setOutcome] = useState({});
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    // fetch employee list for filter (only sales)
    api('/users').then(r => {
      // filter sales
      const sales = (r.data || []).filter(u => u.role === 'sales');
      setEmployees(sales);
    });
  }, []);

  const fetchData = async () => {
    const q = [];
    if (from) q.push(`from=${encodeURIComponent(from)}`);
    if (to) q.push(`to=${encodeURIComponent(to)}`);
    if (employeeId) q.push(`employee_id=${employeeId}`);
    const qs = q.length ? '?' + q.join('&') : '';
    const team = await api(`/calls/team-stats${qs}`);
    setStats(team.data || []);
    const out = await api(`/calls/outcome-distribution${qs}`);
    setOutcome(out.data || {});
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, []);

  const onFilter = async (e) => {
    e.preventDefault();
    fetchData();
  };

  // prepare data for bar chart: top 10 by conversions
  const barData = stats.slice(0, 10).map(s => ({
    name: s.name,
    conversions: Number(s.conversions || 0),
    total_calls: Number(s.total_calls || 0)
  }));

  const pieData = Object.keys(outcome).map((k) => ({ name: k, value: Number(outcome[k] || 0) }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Team Dashboard</h1>

      {/* Filters */}
      <form className="flex gap-3 items-end" onSubmit={onFilter}>
        <div>
          <label className="text-sm text-gray-600">From</label>
          <input type="date" value={from} onChange={e=>setFrom(e.target.value)} className="p-2 border rounded block" />
        </div>
        <div>
          <label className="text-sm text-gray-600">To</label>
          <input type="date" value={to} onChange={e=>setTo(e.target.value)} className="p-2 border rounded block" />
        </div>
        <div>
          <label className="text-sm text-gray-600">Employee</label>
          <select value={employeeId} onChange={e=>setEmployeeId(e.target.value)} className="p-2 border rounded block">
            <option value="">All</option>
            {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
          </select>
        </div>

        <button className="px-3 py-2 bg-blue-600 text-white rounded">Apply</button>
      </form>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <div className="text-sm text-gray-500">Total Team Calls</div>
          <div className="text-2xl font-bold">{ stats.reduce((a,b)=>a+Number(b.total_calls||0),0) }</div>
        </Card>

        <Card>
          <div className="text-sm text-gray-500">Total Connected</div>
          <div className="text-2xl font-bold">{ stats.reduce((a,b)=>a+Number(b.connected_calls||0),0) }</div>
        </Card>

        <Card>
          <div className="text-sm text-gray-500">Total Follow-ups</div>
          <div className="text-2xl font-bold">{ stats.reduce((a,b)=>a+Number(b.follow_ups||0),0) }</div>
        </Card>

        <Card>
          <div className="text-sm text-gray-500">Total Conversions</div>
          <div className="text-2xl font-bold">{ stats.reduce((a,b)=>a+Number(b.conversions||0),0) }</div>
        </Card>
      </div>

      {/* Charts + Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-2">
          <h3 className="text-lg font-semibold mb-3">Top Performers (by conversions)</h3>
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={barData} layout="vertical" margin={{ top: 5, right: 20, left: 50, bottom: 5 }}>
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={150} />
                <Tooltip />
                <Bar dataKey="conversions" fill="#2563EB" />
                <Bar dataKey="total_calls" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-3">Outcome Distribution</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={30} label>
                  {pieData.map((entry, index) => <Cell key={`c-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Leaderboard table */}
      <Card>
        <h3 className="text-lg font-semibold mb-3">Leaderboard</h3>
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left">#</th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Conversions</th>
              <th className="px-4 py-2 text-left">Total Calls</th>
              <th className="px-4 py-2 text-left">Follow Ups</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((s, i) => (
              <tr key={s.employee_id} className={i%2===0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-2">{i+1}</td>
                <td className="px-4 py-2">{s.name}</td>
                <td className="px-4 py-2">{s.conversions}</td>
                <td className="px-4 py-2">{s.total_calls}</td>
                <td className="px-4 py-2">{s.follow_ups}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

    </div>
  );
}
