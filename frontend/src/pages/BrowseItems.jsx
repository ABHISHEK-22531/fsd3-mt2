import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ItemList from '../components/ItemList';
import { getItems, deleteItem } from '../services/item.service';

const REPORT_TYPES = ['All', 'Lost', 'Found'];
const CATEGORIES = ['All', 'Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'];
const STATUS_OPTIONS = ['All', 'Open', 'Claimed', 'Returned'];

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [reportType, setReportType] = useState('All');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getItems({ search, reportType, category, status });
      setItems(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(err.message || 'Failed to fetch item reports.');
    } finally {
      setLoading(false);
    }
  }, [search, reportType, category, status]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchItems();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchItems]);

  const handleDelete = async (id, itemName) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${itemName}"?`);
    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError('');
      setMessage('');
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      setMessage(`Deleted report "${itemName}".`);
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setReportType('All');
    setCategory('All');
    setStatus('All');
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Browse Item Reports</h1>
          <p className="subtitle">Search by item name and filter reports by type, category, or status.</p>
        </div>
        <Link to="/report" className="btn btn-primary">
          + Report Item
        </Link>
      </div>

      <div className="card filters-card">
        <div className="filters-grid">
          <div className="form-group">
            <label htmlFor="search">Search by Item Name</label>
            <input
              id="search"
              type="search"
              placeholder="Search e.g., ID Card, Watch, Bag..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="filterType">Type</label>
            <select id="filterType" value={reportType} onChange={(e) => setReportType(e.target.value)}>
              {REPORT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="filterCategory">Category</label>
            <select id="filterCategory" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="filterStatus">Status</label>
            <select id="filterStatus" value={status} onChange={(e) => setStatus(e.target.value)}>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="filters-footer">
          <span className="muted-text">
            Showing <strong>{items.length}</strong> report{items.length === 1 ? '' : 's'}
          </span>
          <button type="button" className="btn-link" onClick={handleResetFilters}>
            Reset filters
          </button>
        </div>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card loading-state">Loading item reports...</div>
      ) : (
        <ItemList items={items} onDelete={handleDelete} deletingId={deletingId} />
      )}
    </section>
  );
}

export default BrowseItems;
