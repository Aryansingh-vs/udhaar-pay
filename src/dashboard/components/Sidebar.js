import { DASHBOARD_SECTIONS } from '../config';

function Sidebar({ activeSection, onSectionChange, role, profile }) {
  const roleLabel =
    role === 'wholesaler' ? 'Wholesaler Dashboard' : role === 'customer' ? 'Customer Dashboard' : 'Retailer Dashboard';
  const roleIdLabel = role === 'wholesaler' ? 'Wholesaler ID' : role === 'customer' ? 'Customer ID' : 'Retailer ID';

  return (
    <aside className="dash-sidebar">
      <h2>Udhaar Pay</h2>
      <p className="dash-role">{roleLabel}</p>
      <div className="dash-meta">
        <p>User ID: {profile.userId}</p>
        <p>{roleIdLabel}: {profile.roleId}</p>
      </div>
      <nav className="dash-nav">
        {DASHBOARD_SECTIONS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onSectionChange(item)}
            className={activeSection === item ? 'dash-nav-item active' : 'dash-nav-item'}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
