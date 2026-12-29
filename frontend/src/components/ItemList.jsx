import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const formatDate = (dateValue) => {
  if (!dateValue) return 'N/A';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function ItemList({ items, onDelete, deletingId = null }) {
  if (!items || items.length === 0) {
    return (
      <div className="card empty-state">
        <h3>No item reports found</h3>
        <p>Try adjusting your search or filters, or submit a new lost/found report.</p>
        <Link to="/report" className="btn btn-primary">
          Report an Item
        </Link>
      </div>
    );
  }

  return (
    <div className="items-grid">
      {items.map((item) => (
        <article key={item._id} className="card item-card">
          <div className="item-card-top">
            <div className="badge-row">
              <StatusBadge value={item.reportType} variant="type" />
              <StatusBadge value={item.status} variant="status" />
            </div>
            <span className="item-category">{item.category}</span>
          </div>

          <h3 className="item-title">
            <Link to={`/items/${item._id}`}>{item.itemName}</Link>
          </h3>

          <p className="item-desc">{item.description}</p>

          <dl className="item-meta">
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Reported On</dt>
              <dd>{formatDate(item.reportDate)}</dd>
            </div>
            <div>
              <dt>Reported By</dt>
              <dd>
                {item.studentName} ({item.rollNumber})
              </dd>
            </div>
          </dl>

          <div className="item-card-actions">
            <Link to={`/items/${item._id}`} className="btn btn-secondary">
              View Details
            </Link>
            {onDelete && (
              <button
                type="button"
                className="btn btn-danger-outline"
                disabled={deletingId === item._id}
                onClick={() => onDelete(item._id, item.itemName)}
              >
                {deletingId === item._id ? 'Deleting...' : 'Delete'}
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
