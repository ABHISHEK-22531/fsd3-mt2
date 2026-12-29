import { useState } from 'react';

const REPORT_TYPES = ['Lost', 'Found'];
const CATEGORIES = ['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'];

const getTodayDate = () => new Date().toISOString().split('T')[0];

const createInitialState = (initialData) => ({
  itemName: initialData?.itemName || '',
  description: initialData?.description || '',
  reportType: initialData?.reportType || 'Lost',
  category: initialData?.category || 'Electronics',
  location: initialData?.location || '',
  reportDate: initialData?.reportDate
    ? new Date(initialData.reportDate).toISOString().split('T')[0]
    : getTodayDate(),
  studentName: initialData?.studentName || '',
  rollNumber: initialData?.rollNumber || '',
  contactEmail: initialData?.contactEmail || '',
});

function ItemForm({ initialData = null, onSubmit, submitLabel = 'Submit Report', isSubmitting = false }) {
  const [formData, setFormData] = useState(() => createInitialState(initialData));
  const [validationError, setValidationError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = {
      ...formData,
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      location: formData.location.trim(),
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      contactEmail: formData.contactEmail.trim(),
    };

    if (
      !trimmed.itemName ||
      !trimmed.description ||
      !trimmed.location ||
      !trimmed.reportDate ||
      !trimmed.studentName ||
      !trimmed.rollNumber ||
      !trimmed.contactEmail
    ) {
      setValidationError('Please fill in all required fields before submitting.');
      return;
    }

    onSubmit(trimmed);
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {validationError && <div className="alert alert-error">{validationError}</div>}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="itemName">Item Name *</label>
          <input
            id="itemName"
            name="itemName"
            type="text"
            placeholder="e.g., Black Dell Laptop Charger"
            value={formData.itemName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reportType">Report Type *</label>
          <select id="reportType" name="reportType" value={formData.reportType} onChange={handleChange}>
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select id="category" name="category" value={formData.category} onChange={handleChange}>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="location">Location *</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g., Central Library, 2nd Floor"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reportDate">Report Date *</label>
          <input
            id="reportDate"
            name="reportDate"
            type="date"
            value={formData.reportDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentName">Student Name *</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            placeholder="Enter your full name"
            value={formData.studentName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number *</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            placeholder="e.g., 22531"
            value={formData.rollNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contactEmail">Contact Email *</label>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            placeholder="student@campus.edu"
            value={formData.contactEmail}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group full-width">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Describe color, brand, identifying marks, or where/when it was seen..."
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
