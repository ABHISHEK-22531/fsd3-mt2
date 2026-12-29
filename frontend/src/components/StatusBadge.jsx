function StatusBadge({ value, variant = 'status' }) {
  const normalized = (value || '').toLowerCase();

  if (variant === 'type') {
    const typeClass = normalized === 'lost' ? 'badge badge-lost' : 'badge badge-found';
    return <span className={typeClass}>{value}</span>;
  }

  let statusClass = 'badge badge-open';
  if (normalized === 'claimed') statusClass = 'badge badge-claimed';
  if (normalized === 'returned') statusClass = 'badge badge-returned';

  return <span className={statusClass}>{value}</span>;
}

export default StatusBadge;
