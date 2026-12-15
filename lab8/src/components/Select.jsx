import React from "react";

const Select = ({ label, value, onChange, options }) => {
  return (
    <div className="control-group">
      {label && <label>{label}</label>}
      <select className="form-control-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;