import { useNavigate } from 'react-router-dom';
import PropertyForm from '../components/PropertyForm';
import { createProperty } from '../services/api';
import { toast } from 'react-toastify';

export default function AddProperty() {
  const nav = useNavigate();
  const onSubmit = async (data) => {
    try {
      const r = await createProperty(data);
      toast.success('Property created! Awaiting admin approval.');
      nav(`/property/${r.data.property._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create property');
    }
  };
  return (
    <div className="container">
      <div className="form-card wide">
        <h1>Add New Property</h1>
        <p className="subtitle">Fill in the details below. Your listing will be reviewed by admin before going live.</p>
        <PropertyForm onSubmit={onSubmit} />
      </div>
    </div>
  );
}
