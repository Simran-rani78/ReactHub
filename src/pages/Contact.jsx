import { useState } from 'react'

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(false)

    const validate = () => {
        const errs = {}
        if (!form.name.trim()) errs.name = 'Name is required.'
        if (!form.email.trim()) {
            errs.email = 'Email is required.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            errs.email = 'Please enter a valid email address.'
        }
        if (!form.subject.trim()) errs.subject = 'Subject is required.'
        if (!form.message.trim()) {
            errs.message = 'Message is required.'
        } else if (form.message.trim().length < 10) {
            errs.message = 'Message must be at least 10 characters.'
        }
        return errs
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length > 0) {
            setErrors(errs)
            return
        }
        setSubmitted(true)
        setForm({ name: '', email: '', subject: '', message: '' })
        setErrors({})
    }

    const contactInfo = [
        { icon: 'fa-solid fa-envelope', label: 'Email', value: 'hello@reacthub.dev' },
        { icon: 'fa-solid fa-location-dot', label: 'Location', value: 'India' },
        { icon: 'fa-solid fa-clock', label: 'Response Time', value: 'Within 24 hours' },
    ]

    return (
        <>
            <div className="page-header">
                <div className="container">
                    <h1>Contact Us</h1>
                    <p>Have questions? We'd love to hear from you</p>
                </div>
            </div>
            <section className="contact-section">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-7">
                            {submitted ? (
                                <div className="success-alert">
                                    <div style={{ fontSize: '3rem', marginBottom: 12 }}><i className="fa-solid fa-circle-check"></i></div>
                                    <h4 style={{ fontWeight: 700, marginBottom: 8 }}>Message Sent!</h4>
                                    <p style={{ marginBottom: 16 }}>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                                    <button
                                        className="btn-primary-custom"
                                        onClick={() => setSubmitted(false)}
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                                    <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Send a Message</h3>
                                    <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 28, fontSize: '0.95rem' }}>
                                        Fill out the form below and we'll respond shortly.
                                    </p>
                                    <div className="row g-3 mb-3">
                                        <div className="col-sm-6">
                                            <label className="form-label">Full Name *</label>
                                            <input
                                                type="text"
                                                name="name"
                                                id="name"
                                                className={`form-control form-control-custom ${errors.name ? 'is-invalid' : ''}`}
                                                placeholder="John Doe"
                                                value={form.name}
                                                onChange={handleChange}
                                            />
                                            {errors.name && <div className="invalid-feedback" style={{ display: 'block', color: '#f72585', fontSize: '0.82rem', marginTop: 4 }}>{errors.name}</div>}
                                        </div>
                                        <div className="col-sm-6">
                                            <label className="form-label">Email Address *</label>
                                            <input
                                                type="email"
                                                name="email"
                                                id="email"
                                                className={`form-control form-control-custom ${errors.email ? 'is-invalid' : ''}`}
                                                placeholder="john@example.com"
                                                value={form.email}
                                                onChange={handleChange}
                                            />
                                            {errors.email && <div className="invalid-feedback" style={{ display: 'block', color: '#f72585', fontSize: '0.82rem', marginTop: 4 }}>{errors.email}</div>}
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Subject *</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            id="subject"
                                            className={`form-control form-control-custom ${errors.subject ? 'is-invalid' : ''}`}
                                            placeholder="What's this about?"
                                            value={form.subject}
                                            onChange={handleChange}
                                        />
                                        {errors.subject && <div className="invalid-feedback" style={{ display: 'block', color: '#f72585', fontSize: '0.82rem', marginTop: 4 }}>{errors.subject}</div>}
                                    </div>
                                    <div className="mb-4">
                                        <label className="form-label">Message *</label>
                                        <textarea
                                            name="message"
                                            id="message"
                                            rows={6}
                                            className={`form-control form-control-custom ${errors.message ? 'is-invalid' : ''}`}
                                            placeholder="Write your message here..."
                                            value={form.message}
                                            onChange={handleChange}
                                        />
                                        {errors.message && <div className="invalid-feedback" style={{ display: 'block', color: '#f72585', fontSize: '0.82rem', marginTop: 4 }}>{errors.message}</div>}
                                        <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>
                                            {form.message.length} chars
                                        </div>
                                    </div>
                                    <button type="submit" className="btn-primary-custom w-100" style={{ justifyContent: 'center', padding: '14px' }}>
                                        <i className="fa-solid fa-paper-plane"></i> Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                        <div className="col-lg-5">
                            <h3 style={{ fontWeight: 700, marginBottom: 24 }}>Get In Touch</h3>
                            {contactInfo.map(info => (
                                <div key={info.label} className="contact-info-card">
                                    <div className="contact-info-icon"><i className={info.icon}></i></div>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>{info.label}</div>
                                        <div style={{ fontWeight: 600 }}>{info.value}</div>
                                    </div>
                                </div>
                            ))}
                            <div className="glass-card mt-4">
                                <h5 style={{ fontWeight: 700, marginBottom: 12 }}><i className="fa-solid fa-thumbtack"></i> Note</h5>
                                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 0 }}>
                                    This is a student project contact form. Form submissions are validated on the client side.
                                    No data is sent to any server — this demonstrates React form validation techniques.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
