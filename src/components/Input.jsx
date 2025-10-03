
import React from 'react';

function Input ({ label, type = 'text', name, value, onChange, placeholder, errorMessage }) {

    return (
        <div style={{ marginBottom: '1rem' }}>
        {label && <label htmlFor={name} className="form-label">{label}: </label>}
        <input
            type={type}
            id={name}
            name={name}
            className='form-control'
            value={value}
            onChange={onChange}
            placeholder={placeholder}
        />
        {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
        </div>
  );
}

export default Input;