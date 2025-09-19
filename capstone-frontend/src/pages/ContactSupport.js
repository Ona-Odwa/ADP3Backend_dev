import React, { useState } from 'react';

const ContactSupport = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Simulate API call
    try {
      // In a real app, this would be an API call to your backend
      console.log('Submitting contact form:', formData);
      setSubmitted(true);
    } catch (error) {
      console.error('Failed to submit form:', error);
    }
  };

  if (submitted) {
    return (
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-6">
            <div className="card">
              <div className="card-body text-center">
                <h2>Thank You!</h2>
                <p>Your message has been received. We'll get back to you soon.</p>
                <button onClick={() => setSubmitted(false)} className="btn">
                  Send Another Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-6">
          <div className="card">
            <div className="card-body">
              <h2 className="text-center">Contact Support</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="firstName" className="form-label">First Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSupport;