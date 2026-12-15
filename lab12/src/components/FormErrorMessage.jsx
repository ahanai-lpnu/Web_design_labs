import React from "react";
import "./FormErrorMessage.css";

const FIELD_LABELS = {
  firstName: "First Name",
  lastName: "Last Name",
  username: "Username",
  email: "Email",
  password: "Password",
  confirmPassword: "Retype Password",
  phone: "Phone Number",
  postalCode: "Postal Code",
  address: "Shipping Address",
};

export const FieldError = ({ error, touched }) => {
  if (!touched || !error) return null;
  return <span className="field-error-text">{error}</span>;
};

const FormErrorMessage = ({ errors, touched, submitCount }) => {
  const visibleErrors = Object.entries(errors).filter(
    ([field]) => submitCount > 0 || touched[field]
  );

  if (visibleErrors.length === 0) return null;

  return (
    <div className="form-error-summary" role="alert">
      <h4 className="form-error-summary__title">
        Please fix the following errors ({visibleErrors.length}):
      </h4>
      <ul className="form-error-summary__list">
        {visibleErrors.map(([field, message]) => (
          <li key={field}>
            <strong>{FIELD_LABELS[field] || field}:</strong> {message}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FormErrorMessage;
