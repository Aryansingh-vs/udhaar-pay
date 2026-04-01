import { useState } from 'react';
import useDashboardData from '../../hooks/useDashboardData';
import { formatCurrency, formatDate, toISODate } from '../../utils/formatters';
import CreditBadge from '../components/CreditBadge';

const initialForm = {
  customerId: '',
  amount: '',
  date: toISODate(),
  dueDate: toISODate(),
  description: ''
};

function TransactionsModule() {
  const { derived, addTransaction } = useDashboardData();
  const [form, setForm] = useState(initialForm);

  const handleSubmit = (event) => {
    event.preventDefault();
    addTransaction(form);
    setForm((prev) => ({ ...initialForm, customerId: prev.customerId || '' }));
  };

  return (
    <div className="dash-module">
      <h1>Transactions</h1>

      <section className="dash-card">
        <h2>Add Udhaar Transaction</h2>
        <form className="dash-form-grid" onSubmit={handleSubmit}>
          <select
            value={form.customerId}
            onChange={(e) => setForm((prev) => ({ ...prev, customerId: e.target.value }))}
            required
          >
            <option value="">Select Customer</option>
            {derived.customers.map((customer) => (
              <option key={customer.customerId} value={customer.customerId}>
                {customer.name} ({customer.customerId})
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm((prev) => ({ ...prev, amount: e.target.value }))}
            required
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
            required
          />
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
            required
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            required
          />
          <button type="submit" className="btn btn-primary">Add Udhaar</button>
        </form>
      </section>

      <section className="dash-card">
        <h2>Transaction List</h2>
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Outstanding</th>
                <th>Credit Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {derived.filteredTransactions.map((tx) => {
                const customer = derived.customerMap.get(tx.customerId);
                return (
                  <tr key={tx.transactionId}>
                    <td>{tx.transactionId}</td>
                    <td>{customer?.name || tx.customerId}</td>
                    <td>{formatDate(tx.date)}</td>
                    <td>{formatDate(tx.dueDate)}</td>
                    <td>{formatCurrency(tx.amount)}</td>
                    <td>{formatCurrency(tx.outstanding)}</td>
                    <td>{customer?.creditScore || '-'}</td>
                    <td>{customer ? <CreditBadge score={customer.creditScore} /> : '-'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default TransactionsModule;
