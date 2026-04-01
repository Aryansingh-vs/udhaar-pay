import useDashboardData from '../../hooks/useDashboardData';

function SettingsModule() {
  const { state } = useDashboardData();
  const roleIdLabel =
    state.profile.role === 'wholesaler'
      ? 'Wholesaler ID'
      : state.profile.role === 'customer'
        ? 'Customer ID'
        : 'Retailer ID';

  return (
    <div className="dash-module">
      <h1>Settings & System IDs</h1>
      <section className="dash-card">
        <h2>Identity Configuration</h2>
        <div className="profile-grid">
          <p><strong>User ID:</strong> {state.profile.userId}</p>
          <p><strong>{roleIdLabel}:</strong> {state.profile.roleId}</p>
          <p><strong>Business:</strong> {state.profile.businessName}</p>
          <p><strong>Role:</strong> {state.profile.role}</p>
        </div>
      </section>
      <section className="dash-card">
        <h2>Automatic Alert System</h2>
        <ul className="dash-list">
          {state.alerts.map((alert) => (
            <li key={alert.id}>
              <div>
                <p>{alert.type}</p>
                <small>{alert.customerId}</small>
              </div>
              <small>{alert.message}</small>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default SettingsModule;
