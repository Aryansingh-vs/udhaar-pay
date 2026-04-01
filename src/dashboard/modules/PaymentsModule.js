import { useState } from 'react';
import useDashboardData from '../../hooks/useDashboardData';
import { formatCurrency, formatDate, toISODate } from '../../utils/formatters';

const initialForm = {
  customerId: '',
  amount: '',
  paymentDate: toISODate(),
  paymentMethod: 'UPI',
  reference: ''
};

function PaymentsModule() {
  const { derived, addPayment } = useDashboardData();
  const [form, setForm] = useState(initialForm);

  const handleSubmit = (event) => {
    event.preventDefault();
    addPayment(form);
    setForm((prev) => ({ ...initialForm, customerId: prev.customerId || '', paymentMethod: 'UPI' }));
  };

  return (
    <div className="dash-module">
      <h1>Payments</h1>

      <section className="dash-card">
        <h2>Add Payment</h2>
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
            value={form.paymentDate}
            onChange={(e) => setForm((prev) => ({ ...prev, paymentDate: e.target.value }))}
            required
          />
          <select
            value={form.paymentMethod}
            onChange={(e) => setForm((prev) => ({ ...prev, paymentMethod: e.target.value }))}
          >
            <option value="UPI">UPI</option>
            <option value="Cash">Cash</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
          <input
            placeholder="Reference"
            value={form.reference}
            onChange={(e) => setForm((prev) => ({ ...prev, reference: e.target.value }))}
            required
          />
          <button className="btn btn-primary" type="submit">Record Payment</button>
        </form>
      </section>

      <section className="dash-card">
        <h2>Payment History</h2>
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Payment Date</th>
                <th>Method</th>
                <th>Reference</th>
                <th>Delay Days</th>
              </tr>
            </thead>
            <tbody>
              {derived.filteredPayments.map((payment) => {
                const customer = derived.customerMap.get(payment.customerId);
                return (
                  <tr key={payment.paymentId}>
                    <td>{payment.paymentId}</td>
                    <td>{customer?.name || payment.customerId}</td>
                    <td>{formatCurrency(payment.amount)}</td>
                    <td>{formatDate(payment.paymentDate)}</td>
                    <td>{payment.paymentMethod}</td>
                    <td>{payment.reference}</td>
                    <td>{payment.delayDays}</td>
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

export default PaymentsModule;
