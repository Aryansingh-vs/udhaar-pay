import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getCreditStatus } from '../utils/creditScore';
import {
  createCustomer,
  createInvoice,
  createPayment,
  createReminder,
  createTransaction,
  fetchDashboardState,
  removeCustomer,
  updateCustomer,
  updateReminderStatus
} from '../services/dashboardApi';

const DashboardContext = createContext(null);

const EMPTY_STATE = {
  profile: { userId: '-', role: '', roleId: '-', businessName: '' },
  customers: [],
  transactions: [],
  payments: [],
  invoices: [],
  reminders: [],
  alerts: []
};

function withRisk(customer) {
  return {
    ...customer,
    creditStatus: getCreditStatus(customer.creditScore)
  };
}

export function DashboardProvider({ role, children }) {
  const [state, setState] = useState(EMPTY_STATE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    customerId: 'all',
    risk: 'all',
    scoreMin: 0,
    paymentStatus: 'all',
    dateFrom: '',
    dateTo: ''
  });

  const sync = async (action) => {
    try {
      setError('');
      const next = await action();
      setState(next);
    } catch (e) {
      setError(e.message || 'Operation failed');
    }
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetchDashboardState(role)
      .then((data) => {
        if (active) setState(data);
      })
      .catch((e) => {
        if (active) setError(e.message || 'Failed to load dashboard data');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [role]);

  const addCustomer = (payload) => sync(() => createCustomer(role, payload));
  const editCustomer = (customerId, payload) => sync(() => updateCustomer(role, customerId, payload));
  const deleteCustomer = (customerId) => sync(() => removeCustomer(role, customerId));
  const addTransaction = (payload) => sync(() => createTransaction(role, payload));
  const addPayment = (payload) => sync(() => createPayment(role, payload));
  const addInvoice = (payload) => sync(() => createInvoice(role, payload));
  const addReminder = (payload) => sync(() => createReminder(role, payload));
  const setReminderStatus = (reminderId, status) => sync(() => updateReminderStatus(role, reminderId, status));

  const derived = useMemo(() => {
    const customers = state.customers.map(withRisk);
    const search = filters.search.trim().toLowerCase();
    const mapById = new Map(customers.map((c) => [c.customerId, c]));

    const filteredCustomers = customers.filter((c) => {
      const matchSearch =
        !search ||
        c.name.toLowerCase().includes(search) ||
        c.phone.includes(search) ||
        c.customerId.toLowerCase().includes(search);
      const matchCustomer = filters.customerId === 'all' || c.customerId === filters.customerId;
      const matchRisk = filters.risk === 'all' || c.creditStatus.label.toLowerCase() === filters.risk;
      const matchScore = c.creditScore >= Number(filters.scoreMin || 0);
      return matchSearch && matchCustomer && matchRisk && matchScore;
    });

    const filteredTransactions = state.transactions.filter((t) => {
      const customer = mapById.get(t.customerId);
      const query = search;
      const matchSearch =
        !query ||
        t.transactionId.toLowerCase().includes(query) ||
        (customer && customer.name.toLowerCase().includes(query));
      const matchCustomer = filters.customerId === 'all' || t.customerId === filters.customerId;
      const txDate = new Date(t.date);
      const matchFrom = !filters.dateFrom || txDate >= new Date(filters.dateFrom);
      const matchTo = !filters.dateTo || txDate <= new Date(filters.dateTo);
      const status =
        t.outstanding > 0 && new Date(t.dueDate) < new Date()
          ? 'overdue'
          : t.outstanding > 0
            ? 'pending'
            : 'paid';
      const matchStatus = filters.paymentStatus === 'all' || status === filters.paymentStatus;
      return matchSearch && matchCustomer && matchFrom && matchTo && matchStatus;
    });

    const filteredPayments = state.payments.filter((p) => {
      const customer = mapById.get(p.customerId);
      const query = search;
      const matchSearch =
        !query ||
        p.paymentId.toLowerCase().includes(query) ||
        p.reference.toLowerCase().includes(query) ||
        (customer && customer.name.toLowerCase().includes(query));
      const matchCustomer = filters.customerId === 'all' || p.customerId === filters.customerId;
      const payDate = new Date(p.paymentDate);
      const matchFrom = !filters.dateFrom || payDate >= new Date(filters.dateFrom);
      const matchTo = !filters.dateTo || payDate <= new Date(filters.dateTo);
      return matchSearch && matchCustomer && matchFrom && matchTo;
    });

    const filteredInvoices = state.invoices.filter((i) => {
      const customer = mapById.get(i.customerId);
      const query = search;
      const matchSearch =
        !query ||
        i.invoiceId.toLowerCase().includes(query) ||
        (customer && customer.name.toLowerCase().includes(query));
      const matchCustomer = filters.customerId === 'all' || i.customerId === filters.customerId;
      const dueDate = new Date(i.dueDate);
      const matchFrom = !filters.dateFrom || dueDate >= new Date(filters.dateFrom);
      const matchTo = !filters.dateTo || dueDate <= new Date(filters.dateTo);
      return matchSearch && matchCustomer && matchFrom && matchTo;
    });

    const filteredReminders = state.reminders.filter((r) => {
      const customer = mapById.get(r.customerId);
      const query = search;
      const matchSearch =
        !query ||
        r.reminderId.toLowerCase().includes(query) ||
        (customer && customer.name.toLowerCase().includes(query));
      const matchCustomer = filters.customerId === 'all' || r.customerId === filters.customerId;
      return matchSearch && matchCustomer;
    });

    return {
      customers,
      filteredCustomers,
      filteredTransactions,
      filteredPayments,
      filteredInvoices,
      filteredReminders,
      customerMap: mapById,
      highRiskCustomers: customers.filter((c) => c.creditScore < 300),
      averageCreditScore:
        customers.length > 0
          ? Math.round(customers.reduce((sum, c) => sum + c.creditScore, 0) / customers.length)
          : 0
    };
  }, [state, filters]);

  const summary = useMemo(() => {
    const totalUdhaar = state.customers.reduce((s, c) => s + c.totalUdhaarGiven, 0);
    const totalReceived = state.customers.reduce((s, c) => s + c.totalPaid, 0);
    const pending = state.customers.reduce((s, c) => s + c.pendingBalance, 0);
    return {
      totalCustomers: state.customers.length,
      totalUdhaar,
      totalReceived,
      pending,
      averageCreditScore: derived.averageCreditScore,
      highRiskCount: derived.highRiskCustomers.length
    };
  }, [state.customers, derived.averageCreditScore, derived.highRiskCustomers.length]);

  const value = {
    role,
    state,
    loading,
    error,
    filters,
    setFilters,
    summary,
    derived,
    addCustomer,
    editCustomer,
    deleteCustomer,
    addTransaction,
    addPayment,
    addInvoice,
    addReminder,
    setReminderStatus
  };

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboardContext() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error('useDashboardContext must be used inside DashboardProvider');
  }
  return ctx;
}
