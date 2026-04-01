import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';

const roleOptions = [
  { key: 'customer', label: 'Customer' },
  { key: 'retailer', label: 'Retailer' },
  { key: 'wholesaler', label: 'Wholesaler' }
];

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('retailer');

  const selectedRoleLabel = useMemo(() => {
    const selected = roleOptions.find((item) => item.key === role);
    return selected ? selected.label : 'Retailer';
  }, [role]);

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate(`/dashboard/${role}`, {
      state: {
        email,
        roleLabel: selectedRoleLabel
      }
    });
  };

  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          tag="Login"
          title="Access your UdhaarPay dashboard"
          subtitle="Choose your role and login with your email to continue."
        />

        <form className="login-card" onSubmit={handleSubmit}>
          <div>
            <p className="role-title">Choose your role</p>
            <div className="role-grid">
              {roleOptions.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  className={role === option.key ? 'role-pill role-pill-active' : 'role-pill'}
                  onClick={() => setRole(option.key)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <button className="btn btn-primary" type="submit">
            Login as {selectedRoleLabel}
          </button>
        </form>
      </div>
    </section>
  );
}

export default LoginPage;
