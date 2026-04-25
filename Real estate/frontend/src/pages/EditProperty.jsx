import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PropertyForm from '../components/PropertyForm';
import { getProperty, updateProperty } from '../services/api';
import { toast } from 'react-toastify';

export default function EditProperty() {
  const { id } = useParams();
  const nav = useNavigate();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    getProperty(id).then((r) => setInitial(r.data.property)).catch(() => toast.error('Not found'));
  }, [id]);

  const onSubmit = async (data) => {
    try {
      await updateProperty(id, data);
      toast.success('Property updated');
      nav(`/property/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  if (!initial) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div className="container">
      <div className="form-card wide">
        <h1>Edit Property</h1>
        <PropertyForm initial={initial} onSubmit={onSubmit} submitLabel="Save Changes" />
      </div>
    </div>
  );
}
