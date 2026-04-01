import { formatCurrency } from '../../utils/formatters';

function SummaryCards({ summary }) {
  const cards = [
    { label: 'Total Customers', value: summary.totalCustomers },
    { label: 'Total Udhaar Given', value: formatCurrency(summary.totalUdhaar) },
    { label: 'Total Amount Received', value: formatCurrency(summary.totalReceived) },
    { label: 'Total Pending Amount', value: formatCurrency(summary.pending) },
    { label: 'Average Customer Credit Score', value: summary.averageCreditScore },
    { label: 'High Risk Customers Count', value: summary.highRiskCount }
  ];

  return (
    <div className="dash-summary-grid">
      {cards.map((card) => (
        <article key={card.label} className="dash-summary-card">
          <p>{card.label}</p>
          <h3>{card.value}</h3>
        </article>
      ))}
    </div>
  );
}

export default SummaryCards;
