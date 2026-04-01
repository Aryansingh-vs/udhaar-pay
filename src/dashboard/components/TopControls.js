import useDashboardData from '../../hooks/useDashboardData';

function TopControls() {
  const { filters, setFilters, derived } = useDashboardData();

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <section className="dash-controls">
      <input
        placeholder="Search Name, Phone, Customer/Transaction/Payment/Invoice ID"
        value={filters.search}
        onChange={(e) => updateFilter('search', e.target.value)}
      />
      <select value={filters.customerId} onChange={(e) => updateFilter('customerId', e.target.value)}>
        <option value="all">All Customers</option>
        {derived.customers.map((c) => (
          <option key={c.customerId} value={c.customerId}>
            {c.name}
          </option>
        ))}
      </select>
      <select value={filters.risk} onChange={(e) => updateFilter('risk', e.target.value)}>
        <option value="all">All Risk Levels</option>
        <option value="excellent">Excellent</option>
        <option value="good">Good</option>
        <option value="average">Average</option>
        <option value="risky">Risky</option>
        <option value="danger">Danger</option>
      </select>
      <select value={filters.paymentStatus} onChange={(e) => updateFilter('paymentStatus', e.target.value)}>
        <option value="all">All Payment Status</option>
        <option value="paid">Paid</option>
        <option value="pending">Pending</option>
        <option value="overdue">Overdue</option>
      </select>
      <input type="number" min="0" max="1000" placeholder="Min Credit Score" value={filters.scoreMin} onChange={(e) => updateFilter('scoreMin', e.target.value)} />
      <input type="date" value={filters.dateFrom} onChange={(e) => updateFilter('dateFrom', e.target.value)} />
      <input type="date" value={filters.dateTo} onChange={(e) => updateFilter('dateTo', e.target.value)} />
    </section>
  );
}

export default TopControls;
