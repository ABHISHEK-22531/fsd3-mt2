import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async (formData) => {
    try {
      setSubmitting(true);
      setError('');
      const response = await createItem(formData);
      const createdId = response?.data?._id;

      if (createdId) {
        navigate(`/items/${createdId}`, {
          state: { message: 'Item report submitted successfully with status Open.' },
        });
      } else {
        navigate('/browse');
      }
    } catch (err) {
      setError(err.message || 'Failed to submit item report.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Report a Lost or Found Item</h1>
          <p className="subtitle">Every new report is automatically saved with an initial status of Open.</p>
        </div>
        <Link to="/browse" className="btn btn-secondary">
          Back to Browse
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <ItemForm onSubmit={handleCreate} submitLabel="Submit Item Report" isSubmitting={submitting} />
    </section>
  );
}

export default ReportItem;
