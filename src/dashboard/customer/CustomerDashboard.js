import { useMemo, useState } from 'react';
import { FiAlertTriangle, FiClock, FiCreditCard, FiPlusCircle, FiSend, FiTrash2 } from 'react-icons/fi';
import { clampScore, getCreditScoreDelta, getCreditStatus } from '../../utils/creditScore';
import { formatCurrency, formatDate, toISODate } from '../../utils/formatters';
import { generateReminderId, generateRetailerId, generateTransactionId } from '../../utils/idGenerator';

const dayMs = 24 * 60 * 60 * 1000;

const initialShops = [
  {
    relationId: generateTransactionId(),
    retailerId: generateRetailerId(),
    shopName: 'Sharma Kirana',
    totalUdhaar: 6500,
    paidAmount: 2200,
    dueDate: new Date(Date.now() + 2 * dayMs).toISOString(),
    ledger: [
      { id: generateTransactionId(), date: new Date(Date.now() - 10 * dayMs).toISOString(), type: 'udhaar', amount: 3000 },
      { id: generateTransactionId(), date: new Date(Date.now() - 6 * dayMs).toISOString(), type: 'payment', amount: 1200 },
      { id: generateTransactionId(), date: new Date(Date.now() - 3 * dayMs).toISOString(), type: 'udhaar', amount: 3500 },
      { id: generateTransactionId(), date: new Date(Date.now() - 1 * dayMs).toISOString(), type: 'payment', amount: 1000 }
    ]
  },
  {
    relationId: generateTransactionId(),
    retailerId: generateRetailerId(),
    shopName: 'Maa Dairy Point',
    totalUdhaar: 3200,
    paidAmount: 600,
    dueDate: new Date(Date.now() - 4 * dayMs).toISOString(),
    ledger: [
      { id: generateTransactionId(), date: new Date(Date.now() - 18 * dayMs).toISOString(), type: 'udhaar', amount: 3200 },
      { id: generateTransactionId(), date: new Date(Date.now() - 8 * dayMs).toISOString(), type: 'payment', amount: 600 }
    ]
  }
];

const initialAdd = {
  shopName: '',
  totalUdhaar: '',
  dueDate: toISODate()
};

const initialExtension = {
  requestedDate: toISODate(),
  message: ''
};

function getPending(shop) {
  return Math.max(0, shop.totalUdhaar - shop.paidAmount);
}

function getStatus(shop) {
  const pending = getPending(shop);
  if (pending <= 0) {
    return 'Paid';
  }
  const due = new Date(shop.dueDate);
  const now = new Date();
  if (due < now) {
    return 'Overdue';
  }
  const diff = Math.ceil((due.getTime() - now.getTime()) / dayMs);
  if (diff <= 3) {
    return 'Due Soon';
  }
  return 'On Track';
}

function CustomerDashboard() {
  const [shops, setShops] = useState(initialShops);
  const [selectedShopId, setSelectedShopId] = useState(initialShops[0].relationId);
  const [addForm, setAddForm] = useState(initialAdd);
  const [payModalShop, setPayModalShop] = useState(null);
  const [payAmount, setPayAmount] = useState('');
  const [extensionModalShop, setExtensionModalShop] = useState(null);
  const [extensionForm, setExtensionForm] = useState(initialExtension);
  const [extensionRequests, setExtensionRequests] = useState([]);
  const [score, setScore] = useState(100);
  const [scoreHistory, setScoreHistory] = useState([
    { date: new Date().toISOString(), delta: 0, reason: 'Default score initialized at 100' }
  ]);
  const [flashMessage, setFlashMessage] = useState('');

  const selectedShop = useMemo(
    () => shops.find((shop) => shop.relationId === selectedShopId) || shops[0] || null,
    [shops, selectedShopId]
  );

  const summary = useMemo(() => {
    const pending = shops.reduce((sum, s) => sum + getPending(s), 0);
    const dueSoon = shops.filter((s) => getStatus(s) === 'Due Soon').length;
    const overdue = shops.filter((s) => getStatus(s) === 'Overdue').reduce((sum, s) => sum + getPending(s), 0);
    const scoreStatus = getCreditStatus(score);
    return { pending, dueSoon, overdue, scoreStatus };
  }, [shops, score]);

  const smallestPendingShop = useMemo(() => {
    const active = shops.filter((s) => getPending(s) > 0);
    if (!active.length) {
      return null;
    }
    return active.reduce((smallest, current) => (getPending(current) < getPending(smallest) ? current : smallest));
  }, [shops]);

  const alerts = useMemo(() => {
    const list = [];
    shops.forEach((shop) => {
      const status = getStatus(shop);
      if (status === 'Overdue') {
        list.push(`Overdue payment at ${shop.shopName} (${formatCurrency(getPending(shop))}).`);
      } else if (status === 'Due Soon') {
        list.push(`Due soon at ${shop.shopName} on ${formatDate(shop.dueDate)}.`);
      }
    });
    if (score < 300) {
      list.push(`Your score is low (${score}). Pay on time to improve trust.`);
    }
    return list;
  }, [shops, score]);

  const addShopkeeper = (event) => {
    event.preventDefault();
    const amount = Number(addForm.totalUdhaar);
    const shop = {
      relationId: generateTransactionId(),
      retailerId: generateRetailerId(),
      shopName: addForm.shopName,
      totalUdhaar: amount,
      paidAmount: 0,
      dueDate: new Date(addForm.dueDate).toISOString(),
      ledger: [{ id: generateTransactionId(), date: new Date().toISOString(), type: 'udhaar', amount }]
    };
    setShops((prev) => [shop, ...prev]);
    setSelectedShopId(shop.relationId);
    setAddForm(initialAdd);
    setFlashMessage(`Shopkeeper ${shop.shopName} added with Retailer ID ${shop.retailerId}.`);
  };

  const startPayment = (shop) => {
    setPayModalShop(shop);
    setPayAmount(String(getPending(shop)));
  };

  const confirmPayment = (event) => {
    event.preventDefault();
    if (!payModalShop) {
      return;
    }
    const amount = Number(payAmount);
    if (!amount || amount <= 0) {
      setFlashMessage('Enter a valid payment amount.');
      return;
    }
    const pending = getPending(payModalShop);
    const used = Math.min(amount, pending);
    const paymentDate = new Date();
    const delayDays = Math.max(0, Math.floor((paymentDate.getTime() - new Date(payModalShop.dueDate).getTime()) / dayMs));
    const delta = getCreditScoreDelta(delayDays);
    setScore((prev) => clampScore(prev + delta));
    setScoreHistory((prev) => [
      ...prev,
      {
        date: paymentDate.toISOString(),
        delta,
        reason: `Payment to ${payModalShop.shopName} (${delayDays > 0 ? `${delayDays} day late` : 'on time'})`
      }
    ]);

    setShops((prev) =>
      prev.map((shop) =>
        shop.relationId === payModalShop.relationId
          ? {
              ...shop,
              paidAmount: shop.paidAmount + used,
              ledger: [
                ...shop.ledger,
                { id: generateTransactionId(), date: paymentDate.toISOString(), type: 'payment', amount: used }
              ]
            }
          : shop
      )
    );
    setFlashMessage(`Payment of ${formatCurrency(used)} recorded for ${payModalShop.shopName}.`);
    setPayModalShop(null);
    setPayAmount('');
  };

  const removeShop = (shop) => {
    if (getPending(shop) > 0) {
      setFlashMessage(`Cannot remove ${shop.shopName}. Clear full udhaar first.`);
      return;
    }
    setShops((prev) => prev.filter((s) => s.relationId !== shop.relationId));
    setFlashMessage(`${shop.shopName} removed.`);
  };

  const sendExtensionRequest = (event) => {
    event.preventDefault();
    if (!extensionModalShop) {
      return;
    }
    const request = {
      reminderId: generateReminderId(),
      relationId: extensionModalShop.relationId,
      shopName: extensionModalShop.shopName,
      retailerId: extensionModalShop.retailerId,
      requestedDate: extensionForm.requestedDate,
      message: extensionForm.message,
      status: 'Requested',
      createdAt: new Date().toISOString()
    };
    setExtensionRequests((prev) => [request, ...prev]);
    setFlashMessage(`Extension request sent to ${extensionModalShop.shopName}.`);
    setExtensionModalShop(null);
    setExtensionForm(initialExtension);
  };

  return (
    <div className="customer-wrap section">
      <div className="container">
        <h1>Customer Dashboard</h1>
        <p className="muted-line">Limited view for customer account: pay dues, track score, request extension, manage linked shopkeepers.</p>

        <div className="dash-summary-grid">
          <article className="dash-summary-card"><p>Total Udhaar Pending</p><h3>{formatCurrency(summary.pending)}</h3></article>
          <article className="dash-summary-card"><p>Due Soon Shops</p><h3>{summary.dueSoon}</h3></article>
          <article className="dash-summary-card"><p>Overdue Amount</p><h3>{formatCurrency(summary.overdue)}</h3></article>
          <article className="dash-summary-card">
            <p>Your Score</p>
            <h3>{score}</h3>
            <span className={`credit-badge ${summary.scoreStatus.className}`}>{summary.scoreStatus.label}</span>
          </article>
        </div>

        {smallestPendingShop ? (
          <div className="dash-card">
            <h2>Smart Suggestion</h2>
            <p>Pay the smallest pending first: <strong>{smallestPendingShop.shopName}</strong> ({formatCurrency(getPending(smallestPendingShop))})</p>
          </div>
        ) : null}

        <section className="dash-card">
          <h2>Add Shopkeeper (when taking new udhaar)</h2>
          <form className="dash-form-grid" onSubmit={addShopkeeper}>
            <input
              placeholder="Retailer Shop Name"
              value={addForm.shopName}
              onChange={(e) => setAddForm((p) => ({ ...p, shopName: e.target.value }))}
              required
            />
            <input
              type="number"
              placeholder="Udhaar Amount"
              value={addForm.totalUdhaar}
              onChange={(e) => setAddForm((p) => ({ ...p, totalUdhaar: e.target.value }))}
              required
            />
            <input
              type="date"
              value={addForm.dueDate}
              onChange={(e) => setAddForm((p) => ({ ...p, dueDate: e.target.value }))}
              required
            />
            <button type="submit" className="btn btn-primary"><FiPlusCircle /> Add Shopkeeper</button>
          </form>
        </section>

        <section className="dash-card">
          <h2>My Retailer Shopkeepers</h2>
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Retailer Shop Name</th>
                  <th>Retailer ID</th>
                  <th>Total Udhaar</th>
                  <th>Pending Udhaar</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {shops.map((shop) => {
                  const pending = getPending(shop);
                  const status = getStatus(shop);
                  return (
                    <tr key={shop.relationId}>
                      <td>{shop.shopName}</td>
                      <td>{shop.retailerId}</td>
                      <td>{formatCurrency(shop.totalUdhaar)}</td>
                      <td>{formatCurrency(pending)}</td>
                      <td>{formatDate(shop.dueDate)}</td>
                      <td>{status}</td>
                      <td className="table-actions">
                        <button type="button" className="btn btn-outline btn-small" onClick={() => setSelectedShopId(shop.relationId)}>
                          View Ledger
                        </button>
                        <button type="button" className="btn btn-primary btn-small" onClick={() => startPayment(shop)}>
                          <FiCreditCard /> Pay
                        </button>
                        <button type="button" className="btn btn-outline btn-small" onClick={() => setExtensionModalShop(shop)}>
                          <FiSend /> Request Extension
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-small"
                          onClick={() => removeShop(shop)}
                          disabled={pending > 0}
                          title={pending > 0 ? 'Cannot delete until full udhaar is paid.' : 'Delete shopkeeper'}
                        >
                          <FiTrash2 /> Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="rule-note"><FiAlertTriangle /> Shopkeeper cannot be deleted until pending udhaar is zero.</p>
        </section>

        {selectedShop ? (
          <section className="dash-card">
            <h2>{selectedShop.shopName} Ledger</h2>
            <ul className="timeline-list">
              {selectedShop.ledger.map((entry) => (
                <li key={entry.id}>
                  <span>{formatDate(entry.date)}</span>
                  <span>{entry.type === 'udhaar' ? 'Udhaar Added' : 'Payment'}</span>
                  <strong>{formatCurrency(entry.amount)}</strong>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="dash-grid-2">
          <section className="dash-card">
            <h2>Credit Score History</h2>
            <ul className="timeline-list">
              {scoreHistory.slice().reverse().slice(0, 8).map((item, index) => (
                <li key={`${item.date}-${index}`}>
                  <span>{formatDate(item.date)}</span>
                  <span>{item.reason}</span>
                  <strong>{item.delta >= 0 ? `+${item.delta}` : item.delta}</strong>
                </li>
              ))}
            </ul>
          </section>

          <section className="dash-card">
            <h2>Alerts</h2>
            <ul className="dash-list">
              {alerts.length ? alerts.map((a) => <li key={a}>{a}</li>) : <li>No alerts. Keep paying on time.</li>}
            </ul>
          </section>
        </div>

        <section className="dash-card">
          <h2>Extension Request History</h2>
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Reminder ID</th>
                  <th>Retailer Shop</th>
                  <th>Requested Date</th>
                  <th>Message</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {extensionRequests.map((req) => (
                  <tr key={req.reminderId}>
                    <td>{req.reminderId}</td>
                    <td>{req.shopName}</td>
                    <td>{formatDate(req.requestedDate)}</td>
                    <td>{req.message}</td>
                    <td>{req.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {flashMessage ? <p className="feedback-line">{flashMessage}</p> : null}

        {payModalShop ? (
          <div className="modal-backdrop" role="presentation">
            <div className="payment-modal" role="dialog" aria-modal="true" aria-label="Pay udhaar">
              <h3>Pay {payModalShop.shopName}</h3>
              <p>Pending: {formatCurrency(getPending(payModalShop))}</p>
              <form onSubmit={confirmPayment} className="payment-form">
                <input type="number" min="1" value={payAmount} onChange={(e) => setPayAmount(e.target.value)} required />
                <div className="modal-actions">
                  <button className="btn btn-primary" type="submit">Confirm Payment</button>
                  <button className="btn btn-outline" type="button" onClick={() => setPayModalShop(null)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        ) : null}

        {extensionModalShop ? (
          <div className="modal-backdrop" role="presentation">
            <div className="payment-modal" role="dialog" aria-modal="true" aria-label="Request extension">
              <h3>Request Extension - {extensionModalShop.shopName}</h3>
              <form onSubmit={sendExtensionRequest} className="payment-form">
                <input
                  type="date"
                  value={extensionForm.requestedDate}
                  onChange={(e) => setExtensionForm((p) => ({ ...p, requestedDate: e.target.value }))}
                  required
                />
                <textarea
                  rows="3"
                  placeholder="Message to retailer"
                  value={extensionForm.message}
                  onChange={(e) => setExtensionForm((p) => ({ ...p, message: e.target.value }))}
                  required
                />
                <div className="modal-actions">
                  <button className="btn btn-primary" type="submit"><FiClock /> Send Request</button>
                  <button className="btn btn-outline" type="button" onClick={() => setExtensionModalShop(null)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default CustomerDashboard;
