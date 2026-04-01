import {
  generateCustomerId,
  generateInvoiceId,
  generatePaymentId,
  generateReminderId,
  generateRetailerId,
  generateTransactionId,
  generateUserId,
  generateWholesalerId
} from '../utils/idGenerator';

const STORAGE_PREFIX = 'udhaarpay_dashboard';

function getStorageKey(role) {
  return `${STORAGE_PREFIX}_${role}`;
}

function buildSeed(role) {
  const userId = generateUserId();
  const roleId =
    role === 'wholesaler'
      ? generateWholesalerId()
      : role === 'customer'
        ? generateCustomerId()
        : generateRetailerId();
  const today = new Date();
  const day = 24 * 60 * 60 * 1000;
  const c1 = generateCustomerId();
  const c2 = generateCustomerId();
  const c3 = generateCustomerId();
  const t1 = generateTransactionId();
  const t2 = generateTransactionId();
  const t3 = generateTransactionId();

  return {
    profile: {
      userId,
      role,
      roleId,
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
        scoreHistory: [{ date: today.toISOString(), delta: 0, reason: 'Account Created' }],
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
        scoreHistory: [{ date: today.toISOString(), delta: 0, reason: 'Account Created' }],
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
        scoreHistory: [{ date: today.toISOString(), delta: 0, reason: 'Account Created' }],
        totalUdhaarGiven: 48000,
        totalPaid: 10000,
        pendingBalance: 38000,
        paymentDelays: 6
      }
    ],
    transactions: [
      {
        transactionId: t1,
        customerId: c1,
        amount: 32000,
        outstanding: 18000,
        date: new Date(today.getTime() - 18 * day).toISOString(),
        dueDate: new Date(today.getTime() - 2 * day).toISOString(),
        description: 'Monthly stock supply'
      },
      {
        transactionId: t2,
        customerId: c2,
        amount: 22000,
        outstanding: 12000,
        date: new Date(today.getTime() - 12 * day).toISOString(),
        dueDate: new Date(today.getTime() + 3 * day).toISOString(),
        description: 'Electronics dispatch'
      },
      {
        transactionId: t3,
        customerId: c3,
        amount: 28000,
        outstanding: 28000,
        date: new Date(today.getTime() - 42 * day).toISOString(),
        dueDate: new Date(today.getTime() - 10 * day).toISOString(),
        description: 'Bulk grocery shipment'
      }
    ],
    payments: [
      {
        paymentId: generatePaymentId(),
        customerId: c1,
        amount: 14000,
        paymentDate: new Date(today.getTime() - 5 * day).toISOString(),
        paymentMethod: 'UPI',
        reference: 'UPI-2211',
        delayDays: 0
      }
    ],
    invoices: [
      {
        invoiceId: generateInvoiceId(),
        customerId: c1,
        items: 'Stock Invoice',
        amount: 32000,
        dueDate: new Date(today.getTime() + 8 * day).toISOString(),
        status: 'Open',
        createdAt: today.toISOString()
      }
    ],
    reminders: [
      {
        reminderId: generateReminderId(),
        customerId: c3,
        message: 'Please clear pending amount at the earliest.',
        date: today.toISOString(),
        status: 'Sent',
        history: [{ at: today.toISOString(), status: 'Sent' }]
      }
    ],
    alerts: []
  };
}

export function loadDashboardData(role) {
  const key = getStorageKey(role);
  const raw = localStorage.getItem(key);
  if (raw) {
    return JSON.parse(raw);
  }
  const seed = buildSeed(role);
  localStorage.setItem(key, JSON.stringify(seed));
  return seed;
}

export function saveDashboardData(role, state) {
  localStorage.setItem(getStorageKey(role), JSON.stringify(state));
}
