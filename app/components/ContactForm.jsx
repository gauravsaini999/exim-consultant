'use client';

import { useState } from 'react';

const ALLOWED_EXTENSIONS = /\.(pdf|xls|xlsx|png|jpe?g|webp|gif)$/i;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export const metadata = {
    title: 'Contact Us', // Renders as: "Contact Us | EXIM & DGFT Consultancy"
    description: 'Reach out to our DGFT consultants for licensing and compliance support.',
};

export default function ContactPage() {
    const [form, setForm] = useState({
        companyName: '',
        phone: '',
        email: '',
        message: '',
    });
    const [attachment, setAttachment] = useState(null);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState({ type: '', text: '' });
    const [submitting, setSubmitting] = useState(false);

    const validate = () => {
        const nextErrors = {};
        if (form.companyName.trim().length < 2) {
            nextErrors.companyName = 'Please enter your company name (at least 2 characters).';
        }
        if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
            nextErrors.phone = 'Please enter a valid phone number.';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
            nextErrors.email = 'Please enter a valid company email address.';
        }
        if (form.message.trim().length < 10) {
            nextErrors.message = 'Please enter a message of at least 10 characters.';
        }
        if (attachment) {
            if (!ALLOWED_EXTENSIONS.test(attachment.name)) {
                nextErrors.attachment = 'Only PDF, Excel (.xls, .xlsx), or image files are allowed.';
            } else if (attachment.size > MAX_FILE_SIZE) {
                nextErrors.attachment = 'File size must not exceed 5 MB.';
            }
        }
        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0] || null;
        setAttachment(file);
        if (errors.attachment) setErrors((prev) => ({ ...prev, attachment: '' }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: '', text: '' });
        if (!validate()) return;

        setSubmitting(true);
        try {
            const payload = new FormData();
            payload.append('companyName', form.companyName.trim());
            payload.append('phone', form.phone.trim());
            payload.append('email', form.email.trim());
            payload.append('message', form.message.trim());
            if (attachment) payload.append('attachment', attachment);

            const res = await fetch('/api/contact', {
                method: 'POST',
                body: payload,
            });
            const data = await res.json();

            if (!res.ok) {
                setStatus({ type: 'danger', text: data.error || 'Submission failed.' });
            } else {
                setStatus({ type: 'success', text: 'Thank you! Your inquiry has been sent.' });
                setForm({ companyName: '', phone: '', email: '', message: '' });
                setAttachment(null);
                e.target.reset();
            }
        } catch {
            setStatus({ type: 'danger', text: 'Network error. Please try again.' });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="container py-5 contact-box" style={{ maxWidth: '720px' }}>
            <div className="card shadow-sm">
                <div className="card-header bg-primary text-white text-center py-3">
                    <h1 className="h4 mb-0">Contact Our DGFT Consultancy</h1>
                </div>

                <div className="card-body p-4">
                    {status.text && (
                        <div className={`alert alert-${status.type}`} role="alert">
                            {status.text}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate>
                        <div className="mb-3">
                            <label htmlFor="companyName" className="form-label fw-semibold">
                                Company Name *
                            </label>
                            <input
                                type="text"
                                id="companyName"
                                name="companyName"
                                value={form.companyName}
                                onChange={handleChange}
                                className={`form-control ${errors.companyName ? 'is-invalid' : ''}`}
                                placeholder="e.g., ABC Exports Pvt. Ltd."
                            />
                            {errors.companyName && <div className="invalid-feedback">{errors.companyName}</div>}
                        </div>

                        <div className="row g-3 mb-3">
                            <div className="col-12 col-md-6">
                                <label htmlFor="phone" className="form-label fw-semibold">
                                    Phone Number *
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                                    placeholder="+91 98765 43210"
                                />
                                {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                            </div>

                            <div className="col-12 col-md-6">
                                <label htmlFor="email" className="form-label fw-semibold">
                                    Company Email *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                    placeholder="info@company.com"
                                />
                                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                            </div>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="message" className="form-label fw-semibold">
                                Message / License Requirement *
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={4}
                                value={form.message}
                                onChange={handleChange}
                                className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                                placeholder="Share details about Advance Authorisation, DFIA, EPCG, or RoDTEP..."
                            />
                            {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                        </div>

                        <div className="mb-4">
                            <label htmlFor="attachment" className="form-label fw-semibold">
                                Additional Attachment (PDF, Excel, or Image — max 5 MB)
                            </label>
                            <input
                                type="file"
                                id="attachment"
                                accept=".pdf,.xls,.xlsx,image/*"
                                onChange={handleFileChange}
                                className={`form-control ${errors.attachment ? 'is-invalid' : ''}`}
                            />
                            {errors.attachment && <div className="invalid-feedback">{errors.attachment}</div>}
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="btn btn-primary w-100 py-2 fw-semibold"
                        >
                            {submitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}