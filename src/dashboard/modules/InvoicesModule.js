import { useState } from 'react';
import useDashboardData from '../../hooks/useDashboardData';
import { formatCurrency, formatDate, toISODate } from '../../utils/formatters';

const initialForm = {
  customerId: '',
  items: '',
  amount: '',
  dueDate: toISODate(),
  status: 'Open'
};

function InvoicesModule() {
  const { derived, addInvoice } = useDashboardData();
  const [form, setForm] = useState(initialForm);

  const handleSubmit = (event) => {
    event.preventDefault();
    addInvoice(form);
    setForm((prev) => ({ ...initialForm, customerId: prev.customerId || '' }));
  };

  return (
    <div className="dash-module">
      <h1>Invoices</h1>

      <section className="dash-card">
        <h2>Create Invoice</h2>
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
            placeholder="Items"
            value={form.items}
            onChange={(e) => setForm((prev) => ({ ...prev, items: e.target.value }))}
            required
          />
          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm((prev) => ({ ...prev, amount: e.target.value }))}
            required
          />
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
            required
          />
          <select
            value={form.status}
            onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
          >
            <option value="Open">Open</option>
            <option value="Paid">Paid</option>
            <option value="Overdue">Overdue</option>
          </select>
          <button className="btn btn-primary" type="submit">Create Invoice</button>
        </form>
      </section>

      <section className="dash-card">
        <h2>Invoice List</h2>
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {derived.filteredInvoices.map((invoice) => {
                const customer = derived.customerMap.get(invoice.customerId);
                return (
                  <tr key={invoice.invoiceId}>
                    <td>{invoice.invoiceId}</td>
                    <td>{customer?.name || invoice.customerId}</td>
                    <td>{invoice.items}</td>
                    <td>{formatCurrency(invoice.amount)}</td>
                    <td>{formatDate(invoice.dueDate)}</td>
                    <td>{invoice.status}</td>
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

export default InvoicesModule;
