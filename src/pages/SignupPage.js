import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';

const roleOptions = [
  { key: 'customer', label: 'Customer' },
  { key: 'retailer', label: 'Retailer' },
  { key: 'wholesaler', label: 'Wholesaler' }
];

function SignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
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
        name,
        email,
        roleLabel: selectedRoleLabel
      }
    });
  };

  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          tag="Signup"
          title="Create your UdhaarPay account"
          subtitle="Register with email and continue to your role dashboard."
        />

        <form className="login-card" onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <label htmlFor="signup-email">Email Address</label>
          <input
            id="signup-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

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

          <button className="btn btn-primary" type="submit">
            Signup as {selectedRoleLabel}
          </button>
        </form>
      </div>
    </section>
  );
}

export default SignupPage;
