import { useMemo, useState } from 'react';
import useDashboardData from '../../hooks/useDashboardData';
import CreditBadge from '../components/CreditBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';

const emptyForm = {
  name: '',
  phone: '',
  address: '',
  creditLimit: '',
  dueDays: ''
};

function CustomersModule() {
  const { derived, addCustomer, deleteCustomer, editCustomer } = useDashboardData();
  const [form, setForm] = useState(emptyForm);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [editingCustomerId, setEditingCustomerId] = useState(null);

  const selected = useMemo(
    () => derived.customers.find((c) => c.customerId === selectedCustomerId),
    [derived.customers, selectedCustomerId]
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    if (editingCustomerId) {
      editCustomer(editingCustomerId, {
        name: form.name,
        phone: form.phone,
        address: form.address,
        creditLimit: Number(form.creditLimit),
        dueDays: Number(form.dueDays)
      });
      setEditingCustomerId(null);
    } else {
      addCustomer(form);
    }
    setForm(emptyForm);
  };

  const openEdit = (customer) => {
    setEditingCustomerId(customer.customerId);
    setForm({
      name: customer.name,
      phone: customer.phone,
      address: customer.address,
      creditLimit: String(customer.creditLimit),
      dueDays: String(customer.dueDays)
    });
  };

  return (
    <div className="dash-module">
      <h1>Customers</h1>

      <section className="dash-card">
        <h2>{editingCustomerId ? 'Edit Customer' : 'Add Customer'}</h2>
        <form className="dash-form-grid" onSubmit={handleSubmit}>
          <input
            placeholder="Customer Name"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            required
          />
          <input
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            required
          />
          <input
            placeholder="Address"
            value={form.address}
            onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
            required
          />
          <input
            type="number"
            placeholder="Credit Limit"
            value={form.creditLimit}
            onChange={(e) => setForm((prev) => ({ ...prev, creditLimit: e.target.value }))}
            required
          />
          <input
            type="number"
            placeholder="Payment Due Days"
            value={form.dueDays}
            onChange={(e) => setForm((prev) => ({ ...prev, dueDays: e.target.value }))}
            required
          />
          <button type="submit" className="btn btn-primary">
            {editingCustomerId ? 'Update Customer' : 'Add Customer'}
          </button>
        </form>
      </section>

      <section className="dash-card">
        <h2>Customer List</h2>
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Total Balance</th>
                <th>Credit Score</th>
                <th>Credit Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {derived.filteredCustomers.map((customer) => (
                <tr key={customer.customerId}>
                  <td>{customer.customerId}</td>
                  <td>{customer.name}</td>
                  <td>{customer.phone}</td>
                  <td>{formatCurrency(customer.pendingBalance)}</td>
                  <td>{customer.creditScore}</td>
                  <td><CreditBadge score={customer.creditScore} /></td>
                  <td className="table-actions">
                    <button type="button" className="btn btn-outline btn-small" onClick={() => setSelectedCustomerId(customer.customerId)}>
                      View
                    </button>
                    <button type="button" className="btn btn-outline btn-small" onClick={() => openEdit(customer)}>
                      Edit
                    </button>
                    <button type="button" className="btn btn-danger btn-small" onClick={() => deleteCustomer(customer.customerId)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {selected ? (
        <section className="dash-card">
          <h2>Customer Profile</h2>
          <div className="profile-grid">
            <p><strong>Customer ID:</strong> {selected.customerId}</p>
            <p><strong>Name:</strong> {selected.name}</p>
            <p><strong>Phone:</strong> {selected.phone}</p>
            <p><strong>Address:</strong> {selected.address}</p>
            <p><strong>Credit Limit:</strong> {formatCurrency(selected.creditLimit)}</p>
            <p><strong>Payment Due Days:</strong> {selected.dueDays}</p>
            <p><strong>Credit Score:</strong> {selected.creditScore}</p>
            <p><strong>Risk Level:</strong> <CreditBadge score={selected.creditScore} /></p>
            <p><strong>Total Udhaar Given:</strong> {formatCurrency(selected.totalUdhaarGiven)}</p>
            <p><strong>Total Paid:</strong> {formatCurrency(selected.totalPaid)}</p>
            <p><strong>Pending Balance:</strong> {formatCurrency(selected.pendingBalance)}</p>
            <p><strong>Payment Delays:</strong> {selected.paymentDelays}</p>
          </div>

          <h3>Credit Score History</h3>
          <ul className="timeline-list">
            {selected.scoreHistory.map((entry, idx) => (
              <li key={`${selected.customerId}-${idx}`}>
                <span>{formatDate(entry.date)}</span>
                <span>{entry.reason}</span>
                <strong>{entry.delta >= 0 ? `+${entry.delta}` : entry.delta}</strong>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

export default CustomersModule;
