import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';
import StatusBadge from '../components/StatusBadge';

const formatDate = (dateValue) => {
  if (!dateValue) return 'N/A';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function Dashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    lostItems: 0,
    foundItems: 0,
    openReports: 0,
    claimedItems: 0,
    returnedItems: 0,
    recentItems: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getDashboardStats();
      setStats({
        totalReports: data.totalReports ?? 0,
        lostItems: data.lostItems ?? 0,
        foundItems: data.foundItems ?? 0,
        openReports: data.openReports ?? 0,
        claimedItems: data.claimedItems ?? 0,
        returnedItems: data.returnedItems ?? 0,
        recentItems: Array.isArray(data.recentItems) ? data.recentItems : [],
      });
    } catch (err) {
      setError(err.message || 'Unable to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Campus Lost &amp; Found Dashboard</h1>
          <p className="subtitle">Live summary of reported lost and found items across campus.</p>
        </div>
        <div className="header-actions">
          <Link to="/report" className="btn btn-primary">
            + Report Item
          </Link>
          <Link to="/browse" className="btn btn-secondary">
            Browse All
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
          <button type="button" className="btn-link" onClick={loadDashboard}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading dashboard statistics...</div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="card stat-card stat-total">
              <span className="stat-label">Total Reports</span>
              <strong className="stat-value">{stats.totalReports}</strong>
            </div>
            <div className="card stat-card stat-lost">
              <span className="stat-label">Lost Items</span>
              <strong className="stat-value">{stats.lostItems}</strong>
            </div>
            <div className="card stat-card stat-found">
              <span className="stat-label">Found Items</span>
              <strong className="stat-value">{stats.foundItems}</strong>
            </div>
            <div className="card stat-card stat-open">
              <span className="stat-label">Open Reports</span>
              <strong className="stat-value">{stats.openReports}</strong>
            </div>
            <div className="card stat-card stat-returned">
              <span className="stat-label">Returned Items</span>
              <strong className="stat-value">{stats.returnedItems}</strong>
            </div>
          </div>

          <div className="card section-card">
            <div className="section-header">
              <h2>Recent Item Reports</h2>
              <Link to="/browse" className="btn-link">
                View all reports &rarr;
              </Link>
            </div>

            {stats.recentItems.length === 0 ? (
              <p className="muted-text">No reports submitted yet. Be the first to report a lost or found item.</p>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Type</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentItems.map((item) => (
                      <tr key={item._id}>
                        <td className="font-medium">{item.itemName}</td>
                        <td>
                          <StatusBadge value={item.reportType} variant="type" />
                        </td>
                        <td>{item.category}</td>
                        <td>{item.location}</td>
                        <td>{formatDate(item.reportDate)}</td>
                        <td>
                          <StatusBadge value={item.status} variant="status" />
                        </td>
                        <td>
                          <Link to={`/items/${item._id}`} className="btn-link">
                            Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
