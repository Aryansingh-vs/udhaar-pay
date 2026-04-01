import useDashboardData from '../../hooks/useDashboardData';
import { formatCurrency } from '../../utils/formatters';

function sameDay(a, b) {
  return new Date(a).toDateString() === new Date(b).toDateString();
}

function sameMonth(a, b) {
  const da = new Date(a);
  const db = new Date(b);
  return da.getMonth() === db.getMonth() && da.getFullYear() === db.getFullYear();
}

function sameYear(a, b) {
  return new Date(a).getFullYear() === new Date(b).getFullYear();
}

function ReportsModule() {
  const { state, derived, summary } = useDashboardData();
  const now = new Date();

  const dailyReceived = state.payments.filter((p) => sameDay(p.paymentDate, now)).reduce((s, p) => s + p.amount, 0);
  const monthlyReceived = state.payments.filter((p) => sameMonth(p.paymentDate, now)).reduce((s, p) => s + p.amount, 0);
  const yearlyReceived = state.payments.filter((p) => sameYear(p.paymentDate, now)).reduce((s, p) => s + p.amount, 0);

  const dailyUdhaar = state.transactions.filter((t) => sameDay(t.date, now)).reduce((s, t) => s + t.amount, 0);
  const monthlyUdhaar = state.transactions.filter((t) => sameMonth(t.date, now)).reduce((s, t) => s + t.amount, 0);
  const yearlyUdhaar = state.transactions.filter((t) => sameYear(t.date, now)).reduce((s, t) => s + t.amount, 0);

  const maxBar = Math.max(summary.totalUdhaar, summary.totalReceived, summary.pending, 1);
  const riskCounts = {
    excellent: derived.customers.filter((c) => c.creditScore >= 750).length,
    good: derived.customers.filter((c) => c.creditScore >= 500 && c.creditScore < 750).length,
    average: derived.customers.filter((c) => c.creditScore >= 300 && c.creditScore < 500).length,
    risky: derived.customers.filter((c) => c.creditScore < 300).length
  };
  const totalRisk = Object.values(riskCounts).reduce((s, n) => s + n, 0) || 1;

  return (
    <div className="dash-module">
      <h1>Reports</h1>

      <div className="dash-summary-grid">
        <article className="dash-summary-card"><p>Daily Report</p><h3>{formatCurrency(dailyReceived)}</h3></article>
        <article className="dash-summary-card"><p>Monthly Report</p><h3>{formatCurrency(monthlyReceived)}</h3></article>
        <article className="dash-summary-card"><p>Yearly Report</p><h3>{formatCurrency(yearlyReceived)}</h3></article>
        <article className="dash-summary-card"><p>Total Profit</p><h3>{formatCurrency(summary.totalReceived - summary.pending)}</h3></article>
        <article className="dash-summary-card"><p>Total Pending</p><h3>{formatCurrency(summary.pending)}</h3></article>
        <article className="dash-summary-card"><p>Total Received</p><h3>{formatCurrency(summary.totalReceived)}</h3></article>
      </div>

      <div className="dash-grid-2">
        <section className="dash-card">
          <h2>Udhaar vs Payment Chart</h2>
          <div className="chart-bars">
            <div>
              <span>Udhaar</span>
              <div className="bar-track"><div style={{ width: `${(summary.totalUdhaar / maxBar) * 100}%` }} /></div>
              <strong>{formatCurrency(summary.totalUdhaar)}</strong>
            </div>
            <div>
              <span>Payments</span>
              <div className="bar-track"><div style={{ width: `${(summary.totalReceived / maxBar) * 100}%` }} /></div>
              <strong>{formatCurrency(summary.totalReceived)}</strong>
            </div>
            <div>
              <span>Pending</span>
              <div className="bar-track"><div style={{ width: `${(summary.pending / maxBar) * 100}%` }} /></div>
              <strong>{formatCurrency(summary.pending)}</strong>
            </div>
          </div>
        </section>

        <section className="dash-card">
          <h2>Customer Credit Score Chart</h2>
          <div className="chart-bars">
            {derived.customers.slice(0, 6).map((customer) => (
              <div key={customer.customerId}>
                <span>{customer.name}</span>
                <div className="bar-track"><div style={{ width: `${Math.min(100, customer.creditScore / 10)}%` }} /></div>
                <strong>{customer.creditScore}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="dash-grid-2">
        <section className="dash-card">
          <h2>Risk Analysis Chart</h2>
          <div className="chart-bars">
            <div><span>Excellent</span><div className="bar-track"><div style={{ width: `${(riskCounts.excellent / totalRisk) * 100}%` }} /></div><strong>{riskCounts.excellent}</strong></div>
            <div><span>Good</span><div className="bar-track"><div style={{ width: `${(riskCounts.good / totalRisk) * 100}%` }} /></div><strong>{riskCounts.good}</strong></div>
            <div><span>Average</span><div className="bar-track"><div style={{ width: `${(riskCounts.average / totalRisk) * 100}%` }} /></div><strong>{riskCounts.average}</strong></div>
            <div><span>Risky/Danger</span><div className="bar-track"><div style={{ width: `${(riskCounts.risky / totalRisk) * 100}%` }} /></div><strong>{riskCounts.risky}</strong></div>
          </div>
        </section>
        <section className="dash-card">
          <h2>Payment Delay Chart</h2>
          <div className="chart-bars">
            <div><span>On Time</span><div className="bar-track"><div style={{ width: `${(state.payments.filter((p) => p.delayDays === 0).length / (state.payments.length || 1)) * 100}%` }} /></div></div>
            <div><span>Late (1-30)</span><div className="bar-track"><div style={{ width: `${(state.payments.filter((p) => p.delayDays > 0 && p.delayDays <= 30).length / (state.payments.length || 1)) * 100}%` }} /></div></div>
            <div><span>Very Late (30+)</span><div className="bar-track"><div style={{ width: `${(state.payments.filter((p) => p.delayDays > 30).length / (state.payments.length || 1)) * 100}%` }} /></div></div>
          </div>
        </section>
      </div>

      <section className="dash-card">
        <h2>Period Totals</h2>
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Period</th>
                <th>Udhaar Given</th>
                <th>Payments Received</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Daily</td><td>{formatCurrency(dailyUdhaar)}</td><td>{formatCurrency(dailyReceived)}</td></tr>
              <tr><td>Monthly</td><td>{formatCurrency(monthlyUdhaar)}</td><td>{formatCurrency(monthlyReceived)}</td></tr>
              <tr><td>Yearly</td><td>{formatCurrency(yearlyUdhaar)}</td><td>{formatCurrency(yearlyReceived)}</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default ReportsModule;
