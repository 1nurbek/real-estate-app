import { useState } from 'react';

const initialState = {
  q: '',
  city: '',
  propertyType: '',
  listingType: '',
  minPrice: '',
  maxPrice: '',
  minBedrooms: '',
};

export default function SearchFilters({ onSearch, initial = {} }) {
  const [values, setValues] = useState({ ...initialState, ...initial });

  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const cleaned = Object.fromEntries(Object.entries(values).filter(([, v]) => v !== ''));
    onSearch(cleaned);
  };

  const reset = () => {
    setValues(initialState);
    onSearch({});
  };

  return (
    <form className="filters-bar" onSubmit={submit}>
      <div>
        <label>Keyword</label>
        <input name="q" placeholder="Search..." value={values.q} onChange={onChange} />
      </div>
      <div>
        <label>City</label>
        <input name="city" placeholder="e.g. New York" value={values.city} onChange={onChange} />
      </div>
      <div>
        <label>Type</label>
        <select name="propertyType" value={values.propertyType} onChange={onChange}>
          <option value="">Any</option>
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
      <div>
        <label>Listing</label>
        <select name="listingType" value={values.listingType} onChange={onChange}>
          <option value="">Any</option>
          <option value="sale">For Sale</option>
          <option value="rent">For Rent</option>
        </select>
      </div>
      <div>
        <label>Min $</label>
        <input name="minPrice" type="number" placeholder="0" value={values.minPrice} onChange={onChange} />
      </div>
      <div>
        <label>Max $</label>
        <input name="maxPrice" type="number" placeholder="∞" value={values.maxPrice} onChange={onChange} />
      </div>
      <div>
        <label>Min Beds</label>
        <select name="minBedrooms" value={values.minBedrooms} onChange={onChange}>
          <option value="">Any</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
          <option value="5">5+</option>
        </select>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button className="btn" type="submit">Search</button>
        <button className="btn btn-ghost" type="button" onClick={reset}>Reset</button>
      </div>
    </form>
  );
}
