const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');
const { nanoid } = require('nanoid');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
const db = new Database(path.join(dataDir, 'udhaarpay.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS dashboard_states (
    role TEXT PRIMARY KEY,
    data TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

function makeId(prefix) {
  return `${prefix}-${nanoid(8)}`;
}

function clampScore(value) {
  return Math.max(0, Math.min(1000, value));
}

function scoreDelta(delayDays) {
  if (delayDays > 30) return -20;
  if (delayDays > 0) return -10;
  return 10;
}

function generateRoleId(role) {
  if (role === 'wholesaler') return makeId('WHO');
  if (role === 'customer') return makeId('CUS');
  return makeId('RET');
}

function getPending(customer) {
  return Math.max(0, customer.pendingBalance || 0);
}

function buildSeed(role) {
  const now = new Date();
  const day = 24 * 60 * 60 * 1000;
  const c1 = makeId('CUS');
  const c2 = makeId('CUS');
  const c3 = makeId('CUS');
  return {
    profile: {
      userId: makeId('USR'),
      role,
      roleId: generateRoleId(role),
      businessName:
        role === 'wholesaler'
          ? 'Udhaar Pay Wholesale Hub'
          : role === 'customer'
            ? 'Udhaar Pay Customer Account'
            : 'Udhaar Pay Retail Desk'
    },
    customers: [
      {
        customerId: c1,
        name: 'Amit Traders',
        phone: '9876543210',
        address: 'Delhi',
        creditLimit: 120000,
        dueDays: 20,
        creditScore: 640,
        scoreHistory: [{ date: now.toISOString(), delta: 0, reason: 'Account Created' }],
        totalUdhaarGiven: 72000,
        totalPaid: 35000,
        pendingBalance: 37000,
        paymentDelays: 2
      },
      {
        customerId: c2,
        name: 'Neha Stores',
        phone: '9898989898',
        address: 'Jaipur',
        creditLimit: 90000,
        dueDays: 15,
        creditScore: 520,
        scoreHistory: [{ date: now.toISOString(), delta: 0, reason: 'Account Created' }],
        totalUdhaarGiven: 56000,
        totalPaid: 28000,
        pendingBalance: 28000,
        paymentDelays: 4
      },
      {
        customerId: c3,
        name: 'Khan Enterprises',
        phone: '9797979797',
        address: 'Lucknow',
        creditLimit: 100000,
        dueDays: 30,
        creditScore: 220,
        scoreHistory: [{ date: now.toISOString(), delta: 0, reason: 'Account Created' }],
        totalUdhaarGiven: 48000,
        totalPaid: 10000,
        pendingBalance: 38000,
        paymentDelays: 6
      }
    ],
    transactions: [
      {
        transactionId: makeId('TRX'),
        customerId: c1,
        amount: 32000,
        outstanding: 18000,
        date: new Date(now.getTime() - 18 * day).toISOString(),
        dueDate: new Date(now.getTime() - 2 * day).toISOString(),
        description: 'Monthly stock supply'
      },
      {
        transactionId: makeId('TRX'),
        customerId: c2,
        amount: 22000,
        outstanding: 12000,
        date: new Date(now.getTime() - 12 * day).toISOString(),
        dueDate: new Date(now.getTime() + 3 * day).toISOString(),
        description: 'Electronics dispatch'
      },
      {
        transactionId: makeId('TRX'),
        customerId: c3,
        amount: 28000,
        outstanding: 28000,
        date: new Date(now.getTime() - 42 * day).toISOString(),
        dueDate: new Date(now.getTime() - 10 * day).toISOString(),
        description: 'Bulk grocery shipment'
      }
    ],
    payments: [
      {
        paymentId: makeId('PAY'),
        customerId: c1,
        amount: 14000,
        paymentDate: new Date(now.getTime() - 5 * day).toISOString(),
        paymentMethod: 'UPI',
        reference: 'UPI-2211',
        delayDays: 0
      }
    ],
    invoices: [
      {
        invoiceId: makeId('INV'),
        customerId: c1,
        items: 'Stock Invoice',
        amount: 32000,
        dueDate: new Date(now.getTime() + 8 * day).toISOString(),
        status: 'Open',
        createdAt: now.toISOString()
      }
    ],
    reminders: [
      {
        reminderId: makeId('REM'),
        customerId: c3,
        message: 'Please clear pending amount at the earliest.',
        date: now.toISOString(),
        status: 'Sent',
        history: [{ at: now.toISOString(), status: 'Sent' }]
      }
    ],
    alerts: []
  };
}

function applyAlerts(state) {
  const alerts = [];
  state.customers.forEach((customer) => {
    if (customer.creditScore < 100) {
      alerts.push({
        id: `ALT-${customer.customerId}-danger`,
        type: 'Low Credit Score Customer',
        customerId: customer.customerId,
        message: `${customer.name} has dangerous credit score (${customer.creditScore}).`
      });
    } else if (customer.creditScore < 300) {
      alerts.push({
        id: `ALT-${customer.customerId}-risky`,
        type: 'High Risk Customer',
        customerId: customer.customerId,
        message: `${customer.name} is high risk (${customer.creditScore}).`
      });
    }
    if (getPending(customer) > 0 && customer.paymentDelays > 0) {
      alerts.push({
        id: `ALT-${customer.customerId}-late`,
        type: 'Late Payment',
        customerId: customer.customerId,
        message: `${customer.name} has delayed payment behavior.`
      });
    }
  });

  state.transactions.forEach((tx) => {
    if (tx.outstanding > 0 && new Date(tx.dueDate) < new Date()) {
      alerts.push({
        id: `ALT-${tx.transactionId}-overdue`,
        type: 'Overdue Payment',
        customerId: tx.customerId,
        message: `Transaction ${tx.transactionId} is overdue.`
      });
    }
  });

  return { ...state, alerts };
}

function getState(role) {
  const row = db.prepare('SELECT data FROM dashboard_states WHERE role = ?').get(role);
  if (row) {
    return JSON.parse(row.data);
  }
  const seed = applyAlerts(buildSeed(role));
  db.prepare(
    'INSERT INTO dashboard_states(role, data, updated_at) VALUES(?, ?, ?)'
  ).run(role, JSON.stringify(seed), new Date().toISOString());
  return seed;
}

function saveState(role, state) {
  const withAlerts = applyAlerts(state);
  db.prepare(
    `
    INSERT INTO dashboard_states(role, data, updated_at)
    VALUES(?, ?, ?)
    ON CONFLICT(role) DO UPDATE SET
      data = excluded.data,
      updated_at = excluded.updated_at
  `
  ).run(role, JSON.stringify(withAlerts), new Date().toISOString());
  return withAlerts;
}

function validateRole(req, res, next) {
  const { role } = req.params;
  if (!['customer', 'retailer', 'wholesaler'].includes(role)) {
    res.status(400).json({ error: 'Invalid role' });
    return;
  }
  next();
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'udhaarpay-api' });
});

app.get('/api/dashboard/:role', validateRole, (req, res) => {
  const state = getState(req.params.role);
  res.json(state);
});

app.post('/api/dashboard/:role/customers', validateRole, (req, res) => {
  const state = getState(req.params.role);
  const payload = req.body || {};
  const customer = {
    customerId: makeId('CUS'),
    name: payload.name,
    phone: payload.phone,
    address: payload.address,
    creditLimit: Number(payload.creditLimit || 0),
    dueDays: Number(payload.dueDays || 0),
    creditScore: 100,
    scoreHistory: [{ date: new Date().toISOString(), delta: 0, reason: 'Default Score 100' }],
    totalUdhaarGiven: 0,
    totalPaid: 0,
    pendingBalance: 0,
    paymentDelays: 0
  };
  state.customers.unshift(customer);
  res.json(saveState(req.params.role, state));
});

app.put('/api/dashboard/:role/customers/:customerId', validateRole, (req, res) => {
  const state = getState(req.params.role);
  state.customers = state.customers.map((c) =>
    c.customerId === req.params.customerId
      ? {
          ...c,
          ...req.body,
          creditLimit: Number(req.body.creditLimit ?? c.creditLimit),
          dueDays: Number(req.body.dueDays ?? c.dueDays)
        }
      : c
  );
  res.json(saveState(req.params.role, state));
});

app.delete('/api/dashboard/:role/customers/:customerId', validateRole, (req, res) => {
  const state = getState(req.params.role);
  const { customerId } = req.params;
  state.customers = state.customers.filter((c) => c.customerId !== customerId);
  state.transactions = state.transactions.filter((t) => t.customerId !== customerId);
  state.payments = state.payments.filter((p) => p.customerId !== customerId);
  state.invoices = state.invoices.filter((i) => i.customerId !== customerId);
  state.reminders = state.reminders.filter((r) => r.customerId !== customerId);
  res.json(saveState(req.params.role, state));
});

app.post('/api/dashboard/:role/transactions', validateRole, (req, res) => {
  const state = getState(req.params.role);
  const payload = req.body || {};
  const tx = {
    transactionId: makeId('TRX'),
    customerId: payload.customerId,
    amount: Number(payload.amount || 0),
    outstanding: Number(payload.amount || 0),
    date: payload.date,
    dueDate: payload.dueDate,
    description: payload.description
  };
  state.transactions.unshift(tx);
  state.customers = state.customers.map((c) =>
    c.customerId === payload.customerId
      ? {
          ...c,
          totalUdhaarGiven: c.totalUdhaarGiven + tx.amount,
          pendingBalance: c.pendingBalance + tx.amount
        }
      : c
  );
  res.json(saveState(req.params.role, state));
});

app.post('/api/dashboard/:role/payments', validateRole, (req, res) => {
  const state = getState(req.params.role);
  const payload = req.body || {};
  const customer = state.customers.find((c) => c.customerId === payload.customerId);
  if (!customer) {
    res.status(404).json({ error: 'Customer not found' });
    return;
  }

  const paymentDate = new Date(payload.paymentDate);
  let remaining = Number(payload.amount || 0);
  let worstDelay = 0;
  const openTx = state.transactions
    .filter((t) => t.customerId === payload.customerId && t.outstanding > 0)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  openTx.forEach((tx) => {
    if (remaining <= 0) return;
    const used = Math.min(remaining, tx.outstanding);
    tx.outstanding -= used;
    remaining -= used;
    const delay = Math.max(0, Math.floor((paymentDate.getTime() - new Date(tx.dueDate).getTime()) / (24 * 60 * 60 * 1000)));
    worstDelay = Math.max(worstDelay, delay);
  });

  const usedAmount = Number(payload.amount || 0) - remaining;
  const delta = scoreDelta(worstDelay);
  state.payments.unshift({
    paymentId: makeId('PAY'),
    customerId: payload.customerId,
    amount: usedAmount,
    paymentDate: payload.paymentDate,
    paymentMethod: payload.paymentMethod,
    reference: payload.reference,
    delayDays: worstDelay
  });

  state.customers = state.customers.map((c) =>
    c.customerId === payload.customerId
      ? {
          ...c,
          totalPaid: c.totalPaid + usedAmount,
          pendingBalance: Math.max(0, c.pendingBalance - usedAmount),
          paymentDelays: worstDelay > 0 ? c.paymentDelays + 1 : c.paymentDelays,
          creditScore: clampScore(c.creditScore + delta),
          scoreHistory: [
            ...c.scoreHistory,
            {
              date: payload.paymentDate,
              delta,
              reason: `Payment ${worstDelay > 0 ? 'Late' : 'On Time'}`
            }
          ]
        }
      : c
  );

  res.json(saveState(req.params.role, state));
});

app.post('/api/dashboard/:role/invoices', validateRole, (req, res) => {
  const state = getState(req.params.role);
  const payload = req.body || {};
  state.invoices.unshift({
    invoiceId: makeId('INV'),
    customerId: payload.customerId,
    items: payload.items,
    amount: Number(payload.amount || 0),
    dueDate: payload.dueDate,
    status: payload.status,
    createdAt: new Date().toISOString()
  });
  res.json(saveState(req.params.role, state));
});

app.post('/api/dashboard/:role/reminders', validateRole, (req, res) => {
  const state = getState(req.params.role);
  const payload = req.body || {};
  state.reminders.unshift({
    reminderId: makeId('REM'),
    customerId: payload.customerId,
    message: payload.message,
    date: payload.date,
    status: 'Sent',
    history: [{ at: new Date().toISOString(), status: 'Sent' }]
  });
  res.json(saveState(req.params.role, state));
});

app.patch('/api/dashboard/:role/reminders/:reminderId', validateRole, (req, res) => {
  const state = getState(req.params.role);
  const { reminderId } = req.params;
  const { status } = req.body || {};
  state.reminders = state.reminders.map((r) =>
    r.reminderId === reminderId
      ? {
          ...r,
          status,
          history: [...r.history, { at: new Date().toISOString(), status }]
        }
      : r
  );
  res.json(saveState(req.params.role, state));
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`UdhaarPay API running on http://localhost:${PORT}`);
});
