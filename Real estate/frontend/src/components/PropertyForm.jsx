import { useState } from 'react';

const defaults = {
  title: '', description: '', price: '', listingType: 'sale', propertyType: 'apartment',
  address: '', city: '', state: '', country: 'USA', zipCode: '',
  location: { lat: 0, lng: 0 },
  bedrooms: 1, bathrooms: 1, area: 0, areaUnit: 'sqft', yearBuilt: '', parking: 0,
  features: '', amenities: '', images: '',
};

export default function PropertyForm({ initial, onSubmit, submitLabel = 'Create Property' }) {
  const [form, setForm] = useState({
    ...defaults,
    ...(initial || {}),
    features: (initial?.features || []).join(', '),
    amenities: (initial?.amenities || []).join(', '),
    images: (initial?.images || []).join(', '),
    location: initial?.location || { lat: 0, lng: 0 },
  });
  const [busy, setBusy] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    if (name === 'lat' || name === 'lng') {
      setForm({ ...form, location: { ...form.location, [name]: Number(value) } });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const payload = {
      ...form,
      price: Number(form.price),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      area: Number(form.area),
      parking: Number(form.parking),
      yearBuilt: form.yearBuilt ? Number(form.yearBuilt) : undefined,
      features: form.features.split(',').map((s) => s.trim()).filter(Boolean),
      amenities: form.amenities.split(',').map((s) => s.trim()).filter(Boolean),
      images: form.images.split(',').map((s) => s.trim()).filter(Boolean),
    };
    await onSubmit(payload);
    setBusy(false);
  };

  return (
    <form onSubmit={submit}>
      <div className="form-group">
        <label>Title *</label>
        <input name="title" required value={form.title} onChange={onChange} />
      </div>
      <div className="form-group">
        <label>Description *</label>
        <textarea name="description" rows="5" required value={form.description} onChange={onChange} />
      </div>

      <div className="form-row-3">
        <div className="form-group">
          <label>Listing Type *</label>
          <select name="listingType" value={form.listingType} onChange={onChange}>
            <option value="sale">For Sale</option>
            <option value="rent">For Rent</option>
          </select>
        </div>
        <div className="form-group">
          <label>Property Type *</label>
          <select name="propertyType" value={form.propertyType} onChange={onChange}>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="villa">Villa</option>
            <option value="condo">Condo</option>
            <option value="studio">Studio</option>
            <option value="office">Office</option>
            <option value="land">Land</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>
        <div className="form-group">
          <label>Price (USD) *</label>
          <input name="price" type="number" min="0" required value={form.price} onChange={onChange} />
        </div>
      </div>

      <h3 className="mt-1 mb-1">Location</h3>
      <div className="form-group">
        <label>Address *</label>
        <input name="address" required value={form.address} onChange={onChange} />
      </div>
      <div className="form-row-3">
        <div className="form-group"><label>City *</label>
          <input name="city" required value={form.city} onChange={onChange} /></div>
        <div className="form-group"><label>State</label>
          <input name="state" value={form.state} onChange={onChange} /></div>
        <div className="form-group"><label>Zip Code</label>
          <input name="zipCode" value={form.zipCode} onChange={onChange} /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label>Latitude</label>
          <input name="lat" type="number" step="any" value={form.location.lat} onChange={onChange} /></div>
        <div className="form-group"><label>Longitude</label>
          <input name="lng" type="number" step="any" value={form.location.lng} onChange={onChange} /></div>
      </div>

      <h3 className="mt-1 mb-1">Details</h3>
      <div className="form-row-3">
        <div className="form-group"><label>Bedrooms</label>
          <input name="bedrooms" type="number" min="0" value={form.bedrooms} onChange={onChange} /></div>
        <div className="form-group"><label>Bathrooms</label>
          <input name="bathrooms" type="number" min="0" value={form.bathrooms} onChange={onChange} /></div>
        <div className="form-group"><label>Parking</label>
          <input name="parking" type="number" min="0" value={form.parking} onChange={onChange} /></div>
      </div>
      <div className="form-row-3">
        <div className="form-group"><label>Area</label>
          <input name="area" type="number" min="0" value={form.area} onChange={onChange} /></div>
        <div className="form-group"><label>Area Unit</label>
          <select name="areaUnit" value={form.areaUnit} onChange={onChange}>
            <option value="sqft">sq ft</option>
            <option value="sqm">sq m</option>
          </select></div>
        <div className="form-group"><label>Year Built</label>
          <input name="yearBuilt" type="number" value={form.yearBuilt || ''} onChange={onChange} /></div>
      </div>

      <h3 className="mt-1 mb-1">Extras (comma-separated)</h3>
      <div className="form-group"><label>Features</label>
        <input name="features" placeholder="pool, garden, balcony" value={form.features} onChange={onChange} /></div>
      <div className="form-group"><label>Amenities</label>
        <input name="amenities" placeholder="24/7 security, gym" value={form.amenities} onChange={onChange} /></div>
      <div className="form-group"><label>Image URLs</label>
        <input name="images" placeholder="https://..., https://..." value={form.images} onChange={onChange} /></div>

      <button className="btn btn-block btn-lg mt-1" disabled={busy}>
        {busy ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
