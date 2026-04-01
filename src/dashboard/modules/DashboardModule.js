import useDashboardData from '../../hooks/useDashboardData';
import CreditBadge from '../components/CreditBadge';
import SummaryCards from '../components/SummaryCards';
import { formatCurrency, formatDate } from '../../utils/formatters';

function DashboardModule() {
  const { summary, derived, state } = useDashboardData();
  const recentTransactions = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  const topGoodCustomers = [...derived.customers].sort((a, b) => b.creditScore - a.creditScore).slice(0, 5);
  const highRisk = derived.highRiskCustomers.slice(0, 5);

  return (
    <div className="dash-module">
      <h1>Dashboard Overview</h1>
      <SummaryCards summary={summary} />

      <div className="dash-grid-2">
        <section className="dash-card">
          <h2>Recent Transactions</h2>
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Outstanding</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx) => {
                  const customer = derived.customerMap.get(tx.customerId);
                  return (
                    <tr key={tx.transactionId}>
                      <td>{tx.transactionId}</td>
                      <td>{customer?.name || tx.customerId}</td>
                      <td>{formatCurrency(tx.amount)}</td>
                      <td>{formatDate(tx.dueDate)}</td>
                      <td>{formatCurrency(tx.outstanding)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="dash-card">
          <h2>Top Good Customers</h2>
          <ul className="dash-list">
            {topGoodCustomers.map((customer) => (
              <li key={customer.customerId}>
                <div>
                  <p>{customer.name}</p>
                  <small>{customer.customerId}</small>
                </div>
                <div className="dash-right-align">
                  <strong>{customer.creditScore}</strong>
                  <CreditBadge score={customer.creditScore} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="dash-card">
        <h2>High Risk Customers</h2>
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Pending</th>
                <th>Credit Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {highRisk.map((customer) => (
                <tr key={customer.customerId}>
                  <td>{customer.customerId}</td>
                  <td>{customer.name}</td>
                  <td>{formatCurrency(customer.pendingBalance)}</td>
                  <td>{customer.creditScore}</td>
                  <td><CreditBadge score={customer.creditScore} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default DashboardModule;
