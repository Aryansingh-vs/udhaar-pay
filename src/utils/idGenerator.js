import { nanoid } from 'nanoid';

function buildId(prefix) {
  return `${prefix}-${nanoid(8)}`;
}

export function generateUserId() {
  return buildId('USR');
}

export function generateRetailerId() {
  return buildId('RET');
}

export function generateWholesalerId() {
  return buildId('WHO');
}

export function generateCustomerId() {
  return buildId('CUS');
}

export function generateTransactionId() {
  return buildId('TRX');
}

export function generatePaymentId() {
  return buildId('PAY');
}

export function generateInvoiceId() {
  return buildId('INV');
}

export function generateReminderId() {
  return buildId('REM');
}
