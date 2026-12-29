import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import ItemForm from '../components/ItemForm';
import { getItemById, updateItem, deleteItem } from '../services/item.service';

const STATUS_OPTIONS = ['Open', 'Claimed', 'Returned'];

const formatDateTime = (dateValue) => {
  if (!dateValue) return 'N/A';
  return new Date(dateValue).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatDate = (dateValue) => {
  if (!dateValue) return 'N/A';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [item, setItem] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Open');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState(location.state?.message || '');

  useEffect(() => {
    const loadItem = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await getItemById(id);
        setItem(response.data);
        setSelectedStatus(response.data.status);
      } catch (err) {
        setError(err.message || 'Failed to load item details.');
      } finally {
        setLoading(false);
      }
    };

    loadItem();
  }, [id]);

  const handleStatusUpdate = async (newStatus) => {
    if (!item) return;

    try {
      setSaving(true);
      setError('');
      setMessage('');
      const response = await updateItem(item._id, { status: newStatus });
      setItem(response.data);
      setSelectedStatus(response.data.status);
      setMessage(`Status updated to "${response.data.status}".`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setSaving(false);
    }
  };

  const handleDetailsUpdate = async (formData) => {
    if (!item) return;

    try {
      setSaving(true);
      setError('');
      setMessage('');
      const response = await updateItem(item._id, formData);
      setItem(response.data);
      setSelectedStatus(response.data.status);
      setIsEditing(false);
      setMessage('Item details updated successfully.');
    } catch (err) {
      setError(err.message || 'Failed to update item details.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    const confirmed = window.confirm(`Are you sure you want to delete "${item.itemName}"?`);
    if (!confirmed) return;

    try {
      setDeleting(true);
      setError('');
      await deleteItem(item._id);
      navigate('/browse');
    } catch (err) {
      setError(err.message || 'Failed to delete item.');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <section className="page">
        <div className="card loading-state">Loading item details...</div>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="page">
        <div className="alert alert-error">{error || 'Item report not found.'}</div>
        <Link to="/browse" className="btn btn-secondary">
          Back to Browse Items
        </Link>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <div className="badge-row" style={{ marginBottom: '0.5rem' }}>
            <StatusBadge value={item.reportType} variant="type" />
            <StatusBadge value={item.status} variant="status" />
            <span className="item-category">{item.category}</span>
          </div>
          <h1>{item.itemName}</h1>
          <p className="subtitle">Reported on {formatDate(item.reportDate)}</p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIsEditing((prev) => !prev)}
          >
            {isEditing ? 'Cancel Edit' : 'Edit Details'}
          </button>
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete Report'}
          </button>
          <Link to="/browse" className="btn btn-secondary">
            &larr; Browse
          </Link>
        </div>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {isEditing ? (
        <ItemForm
          initialData={item}
          onSubmit={handleDetailsUpdate}
          submitLabel="Save Changes"
          isSubmitting={saving}
        />
      ) : (
        <div className="details-layout">
          <div className="card details-card">
            <h2>Item Information</h2>
            <p className="details-description">{item.description}</p>

            <dl className="details-grid">
              <div>
                <dt>Location</dt>
                <dd>{item.location}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{item.category}</dd>
              </div>
              <div>
                <dt>Report Type</dt>
                <dd>{item.reportType}</dd>
              </div>
              <div>
                <dt>Report Date</dt>
                <dd>{formatDate(item.reportDate)}</dd>
              </div>
              <div>
                <dt>Student Name</dt>
                <dd>{item.studentName}</dd>
              </div>
              <div>
                <dt>Roll Number</dt>
                <dd>{item.rollNumber}</dd>
              </div>
              <div>
                <dt>Contact Email</dt>
                <dd>
                  <a href={`mailto:${item.contactEmail}`}>{item.contactEmail}</a>
                </dd>
              </div>
              <div>
                <dt>Current Status</dt>
                <dd>
                  <StatusBadge value={item.status} variant="status" />
                </dd>
              </div>
              <div>
                <dt>Created At</dt>
                <dd>{formatDateTime(item.createdAt)}</dd>
              </div>
              <div>
                <dt>Last Updated</dt>
                <dd>{formatDateTime(item.updatedAt)}</dd>
              </div>
            </dl>
          </div>

          <aside className="card status-panel">
            <h2>Update Status</h2>
            <p className="muted-text">Mark this report when the item is claimed or returned to its owner.</p>

            <div className="form-group">
              <label htmlFor="statusSelect">Select Status</label>
              <select
                id="statusSelect"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                {STATUS_OPTIONS.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-block"
              disabled={saving || selectedStatus === item.status}
              onClick={() => handleStatusUpdate(selectedStatus)}
            >
              {saving ? 'Updating...' : 'Update Status'}
            </button>

            <div className="quick-status-buttons">
              <button
                type="button"
                className="btn btn-claimed"
                disabled={saving || item.status === 'Claimed'}
                onClick={() => handleStatusUpdate('Claimed')}
              >
                Mark as Claimed
              </button>
              <button
                type="button"
                className="btn btn-returned"
                disabled={saving || item.status === 'Returned'}
                onClick={() => handleStatusUpdate('Returned')}
              >
                Mark as Returned
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default ItemDetails;
