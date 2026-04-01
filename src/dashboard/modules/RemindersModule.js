import { useState } from 'react';
import useDashboardData from '../../hooks/useDashboardData';
import { formatDate, toISODate } from '../../utils/formatters';

const initialForm = {
  customerId: '',
  message: '',
  date: toISODate()
};

function RemindersModule() {
  const { derived, addReminder, setReminderStatus } = useDashboardData();
  const [form, setForm] = useState(initialForm);

  const handleSubmit = (event) => {
    event.preventDefault();
    addReminder(form);
    setForm((prev) => ({ ...initialForm, customerId: prev.customerId || '' }));
  };

  return (
    <div className="dash-module">
      <h1>Reminders</h1>

      <section className="dash-card">
        <h2>Send Reminder</h2>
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
            placeholder="Reminder Message"
            value={form.message}
            onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
            required
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
            required
          />
          <button className="btn btn-primary" type="submit">Send Reminder</button>
        </form>
      </section>

      <section className="dash-card">
        <h2>Reminder Tracker</h2>
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Reminder ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Status</th>
                <th>Message</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {derived.filteredReminders.map((reminder) => (
                <tr key={reminder.reminderId}>
                  <td>{reminder.reminderId}</td>
                  <td>{derived.customerMap.get(reminder.customerId)?.name || reminder.customerId}</td>
                  <td>{formatDate(reminder.date)}</td>
                  <td>{reminder.status}</td>
                  <td>{reminder.message}</td>
                  <td className="table-actions">
                    <button className="btn btn-outline btn-small" type="button" onClick={() => setReminderStatus(reminder.reminderId, 'Delivered')}>
                      Delivered
                    </button>
                    <button className="btn btn-outline btn-small" type="button" onClick={() => setReminderStatus(reminder.reminderId, 'Failed')}>
                      Failed
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default RemindersModule;
