import React from "react";
import { Btn } from "@/components/btn/Btn";
import "./form.scss";

export const FormSnippet: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // handle form submit logic here if needed
  };

  return (
    <div className="padding-32 grc-4 pst h-100 features-card">
      <div className="mb-4">
        <h2 className="mb-2 title wow fadeUp">Ready to get started?</h2>
        <p className="text-secondary small">Fill out the form below and we'll reach out within 24 hours.</p>
      </div>

      <form className="grc" onSubmit={handleSubmit}>
        <div className="grc-12 mb-4">
          <input type="text" className="form-control custom-field" placeholder="Name" required />
        </div>

        <div className="grc-12 mb-4">
          <input type="email" className="form-control custom-field" placeholder="Email ID" required />
        </div>

        <div className="grc-12 mb-4">
          <input type="tel" className="form-control custom-field" placeholder="+91 999-999-9999" />
        </div>

        <div className="grc-12 mb-4">
          <select className="form-select custom-field w-100" defaultValue="" required>
            <option value="" disabled>Select a service</option>
            <option value="CTV Advertising">CTV Advertising</option>
            <option value="Performance Marketing">Performance Marketing</option>
            <option value="SEO Services">SEO Services</option>
            <option value="Social Media Marketing">Social Media Marketing</option>
          </select>
        </div>
        <div className="grc-12 mb-4">
          <textarea className="form-control custom-field" style={{ height: "100%" }} rows={3}
            placeholder="How can we help you?"></textarea>
        </div>
        <div className="form-check d-flex align-items-center gap-2 mb-3 grc-12">
          <input className="form-check-input" type="checkbox" id="consentCheck" required />
          <label className="checkbox-label" htmlFor="consentCheck">
            I agree to opt-in to adomantra's mailing list.*
          </label>
        </div>
        <div className="grc-12 mt-4">
          <Btn text="Get Free Consultation" type="submit" className="w-100" />
        </div>
      </form>
    </div>
  );
};

export default FormSnippet;