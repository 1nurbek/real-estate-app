import { useState } from 'react';
import { toast } from 'react-toastify';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [busy, setBusy] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setBusy(true);
    // For a dissertation demo this can just be a mock success (no general contact endpoint).
    setTimeout(() => {
      toast.success('Message sent! We will get back to you within 24 hours.');
      setForm({ name: '', email: '', subject: '', message: '' });
      setBusy(false);
    }, 800);
  };

  return (
    <div className="container section" style={{ padding: '3rem 1.25rem' }}>
      <div className="section-title">
        <h2>Get in Touch</h2>
        <p>Have a question or feedback? We'd love to hear from you.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="sidebar-card">
          <h3 className="mb-1">Contact Info</h3>
          <p style={{ marginBottom: '0.75rem' }}>📧 <a href="mailto:info@estatehub.com">info@estatehub.com</a></p>
          <p style={{ marginBottom: '0.75rem' }}>📞 <a href="tel:+15555550100">+1 (555) 555-0100</a></p>
          <p style={{ marginBottom: '0.75rem' }}>📍 123 Market Street, New York, NY 10001</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '1rem' }}>
            Office hours:<br />Mon–Fri 9am–6pm<br />Sat 10am–4pm
          </p>
        </div>
        <div className="sidebar-card">
          <h3 className="mb-1">Send a message</h3>
          <form onSubmit={submit}>
            <div className="form-row">
              <div className="form-group"><label>Name *</label>
                <input name="name" required value={form.name} onChange={onChange} /></div>
              <div className="form-group"><label>Email *</label>
                <input name="email" type="email" required value={form.email} onChange={onChange} /></div>
            </div>
            <div className="form-group"><label>Subject</label>
              <input name="subject" value={form.subject} onChange={onChange} /></div>
            <div className="form-group"><label>Message *</label>
              <textarea name="message" rows="6" required value={form.message} onChange={onChange} /></div>
            <button className="btn btn-lg" disabled={busy}>{busy ? 'Sending...' : 'Send Message'}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
