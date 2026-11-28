import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [logs, setLogs] = useState([]);
  const [message, setMessage] = useState("Loading audit logs...");
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("ALL");
  const [ipFilter, setIpFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    fetch("http://localhost:5000/api/logs")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch logs");
        return res.json();
      })
      .then((data) => {
        setLogs(data);
        setMessage("");
      })
      .catch(() => setMessage("Unable to load audit logs"));
  }, []);

  const activeUsers = new Set(
    logs.map((log) => log.username)
  ).size;

  const filteredLogs = logs
    .filter((log) => {
      const text = search.toLowerCase();

      const matchesSearch =
        String(log.username || "").toLowerCase().includes(text) ||
        String(log.action || "").toLowerCase().includes(text) ||
        String(log.description || "").toLowerCase().includes(text);

      const matchesAction =
        actionFilter === "ALL" ||
        log.action === actionFilter;

      const matchesIP =
        String(log.ip_address || "")
          .toLowerCase()
          .includes(ipFilter.toLowerCase());

      return matchesSearch && matchesAction && matchesIP;
    })
    .sort((a, b) => {
      const difference =
        new Date(a.created_at) - new Date(b.created_at);

      return sortOrder === "newest"
        ? -difference
        : difference;
    });
    const activityTypes = [
    "LOGIN",
    "LOGOUT",
    "CREATE",
    "UPDATE",
    "DELETE"
  ];
const activityCounts = activityTypes.map((action) => ({
    action,
    count: logs.filter((log) => log.action === action).length
   
}));
const maxActivityCount = Math.max(
  ...activityCounts.map((item) => item.count),
  1
);
const userActivityCounts = logs.reduce((counts, log) => {
  const username = log.username || "Unknown";
  counts[username] = (counts[username] || 0) + 1;
  return counts;
}, {});

const mostActiveUser = Object.entries(userActivityCounts)
  .sort((a, b) => b[1] - a[1])[0];
  return (
    <div className="dashboard">
      <header className="header">
        <h1>Audit Trail Viewer</h1>
        <p>Monitor and manage system activities</p>
      </header>

      <main className="container">

        <div className="stats">
          <div className="stat-card">
            <h3>Total Audit Logs</h3>
            <h2>{logs.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Users in Audit Logs</h3>
            <h2>{activeUsers}</h2>
          </div>

          <div className="stat-card">
            <h3>System Status</h3>
            <h2 className="status">Online</h2>
          </div>
          <div className="stat-card">
  <h3>Most Active User</h3>
  <h2>
    {mostActiveUser ? mostActiveUser[0] : "No activity"}
  </h2>
  <p>
    {mostActiveUser ? `${mostActiveUser[1]} activities` : ""}
  </p>
</div>
        </div>

        <section className="logs">
          <h2>Recent Activities</h2>

          <div className="filters">
            <input
              type="text"
              placeholder="Search username, action or description"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
            >
              <option value="ALL">All Actions</option>
              <option value="LOGIN">LOGIN</option>
              <option value="LOGOUT">LOGOUT</option>
              <option value="CREATE">CREATE</option>
              <option value="UPDATE">UPDATE</option>
              <option value="DELETE">DELETE</option>
            </select>

            <input
              type="text"
              placeholder="Filter by IP address"
              value={ipFilter}
              onChange={(e) => setIpFilter(e.target.value)}
            />

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>

          <p className="result-count">
            Showing {filteredLogs.length} of {logs.length} records
          </p>

          {message && <p>{message}</p>}

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Action</th>
                  <th>Description</th>
                  <th>IP Address</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {filteredLogs.map((log) => (
                  <tr key={log.id}>
                    <td>{log.id}</td>
                    <td>{log.username}</td>
                    <td>{log.action}</td>
                    <td>{log.description}</td>
                    <td>{log.ip_address}</td>
                    <td>
                      {new Date(log.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}

                {filteredLogs.length === 0 && (
                  <tr>
                    <td colSpan="6">
                      No matching audit records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;