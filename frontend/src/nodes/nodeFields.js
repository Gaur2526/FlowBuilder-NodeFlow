export const Field = ({ label, children }) => (
  <label className="node-field">
    <span>{label}</span>
    {children}
  </label>
);
