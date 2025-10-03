function Select({ label, name, value, onChange, options, errorMessage }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && <label htmlFor={name}>{label}</label>}
      <select name={name} id={name} value={value} onChange={onChange} className="form-control">
        <option value="">Select...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
    </div>
  );
}

export default Select;