const API_BASE = process.env.REACT_APP_API_URL || '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'API request failed');
  }
  return response.json();
}

export function fetchDashboardState(role) {
  return request(`/dashboard/${role}`);
}

export function createCustomer(role, payload) {
  return request(`/dashboard/${role}/customers`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateCustomer(role, customerId, payload) {
  return request(`/dashboard/${role}/customers/${customerId}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export function removeCustomer(role, customerId) {
  return request(`/dashboard/${role}/customers/${customerId}`, {
    method: 'DELETE'
  });
}

export function createTransaction(role, payload) {
  return request(`/dashboard/${role}/transactions`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function createPayment(role, payload) {
  return request(`/dashboard/${role}/payments`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function createInvoice(role, payload) {
  return request(`/dashboard/${role}/invoices`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function createReminder(role, payload) {
  return request(`/dashboard/${role}/reminders`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateReminderStatus(role, reminderId, status) {
  return request(`/dashboard/${role}/reminders/${reminderId}`, {
    method: 'PATCH',
    body: JSON.stringify({ status })
  });
}
