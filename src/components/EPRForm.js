import React, { useState } from "react";
import "./EPRForm.css";

const EPRForm = ({ onClose, type = "ewaste" }) => {
  const [formData, setFormData] = useState({
    company: "",
    phone: "",
    email: "",
    address: "",
    categories: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/epr/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          type: `epr-${type}`,
        }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({
          company: "",
          phone: "",
          email: "",
          address: "",
          categories: "",
        });
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCategories = () => {
    if (type === "ewaste") {
      return [
        { value: "", label: "Categories for EPR" },
        { value: "Producer", label: "Producer" },
        { value: "Manufacturing", label: "Manufacturing" },
        { value: "Refurbish", label: "Refurbish" },
        { value: "Recycler", label: "Recycler" },
        { value: "Others", label: "Others" },
      ];
    } else {
      return [
        { value: "", label: "Categories for EPR" },
        { value: "Producer", label: "Producer" },
        { value: "Brand Owner", label: "Brand Owner" },
        { value: "Importer", label: "Importer" },
        { value: "PWP", label: "PWP" },
        { value: "Others", label: "Others" },
      ];
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content epr-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>
            EPR Registration for{" "}
            {type === "ewaste" ? "E-waste" : "Plastic waste"}
          </h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="epr-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="company">Company Name *</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company Name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Mobile Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Mobile Number"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address *</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="10"
              placeholder="Address"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="categories">Categories *</label>
            <select
              id="categories"
              name="categories"
              value={formData.categories}
              onChange={handleChange}
              required
            >
              {getCategories().map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {submitStatus && (
            <div className={`submit-status ${submitStatus}`}>
              {submitStatus === "success"
                ? "EPR registration submitted successfully!"
                : "Error submitting registration. Please try again."}
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EPRForm;

