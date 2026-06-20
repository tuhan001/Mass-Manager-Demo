export const PAYMENT_METHODS = Object.freeze({
  BKASH: 'bkash',
  NAGAD: 'nagad',
  ROCKET: 'rocket',
  CASH: 'cash',
  BANK: 'bank'
});

export const PAYMENT_STATUS = Object.freeze({
  PENDING: 'pending',
  SUBMITTED: 'submitted',
  VERIFIED: 'verified',
  REJECTED: 'rejected',
  REFUNDED: 'refunded'
});

export const paymentMethodValues = Object.values(PAYMENT_METHODS);
export const paymentStatusValues = Object.values(PAYMENT_STATUS);
