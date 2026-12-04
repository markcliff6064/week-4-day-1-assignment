function AlertBox({ type, message, children }) {
  // The type is added to the class name so CSS can choose its colour.
  return (
    <div className={`alert-box ${type}`}>
      <strong>{message}</strong>
      {/* children lets a parent component place extra content inside this alert. */}
      {children}
    </div>
  );
}

export default AlertBox;
