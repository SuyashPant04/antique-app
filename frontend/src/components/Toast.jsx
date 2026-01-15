const Toast = ({ title, description, status }) => {
  return (
    <div className={`toast ${status}`} role="alert">
      <div style={{ fontWeight: 600 }}>{title}</div>
      <div>{description}</div>
    </div>
  );
};

export default Toast;
