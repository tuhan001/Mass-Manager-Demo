import { env } from '../config/env.js';
import { PAYMENT_METHODS } from '../constants/payment.js';
import { ApiError } from '../utils/ApiError.js';

const instructions = {
  [PAYMENT_METHODS.BKASH]: 'Send Money to the configured bKash merchant number and submit the transaction ID.',
  [PAYMENT_METHODS.NAGAD]: 'Send Money to the configured Nagad merchant number and submit the transaction ID.',
  [PAYMENT_METHODS.ROCKET]: 'Send Money to the configured Rocket merchant account and submit the transaction ID.',
  [PAYMENT_METHODS.CASH]: 'Pay cash to the mess manager and wait for manual verification.',
  [PAYMENT_METHODS.BANK]: 'Transfer to the mess bank account and upload the payment receipt.'
};

export async function initiatePayment({ method, amount, member, month }) {
  if (!Object.values(PAYMENT_METHODS).includes(method)) {
    throw new ApiError(400, 'Unsupported payment method');
  }

  const base = {
    method,
    amount,
    member,
    month,
    instructions: instructions[method],
    providerReference: `${method.toUpperCase()}-${Date.now()}`
  };

  if (method === PAYMENT_METHODS.BKASH && env.payments.bkash.baseUrl) {
    return {
      ...base,
      checkoutUrl: `${env.payments.bkash.baseUrl}/checkout`,
      mode: 'provider'
    };
  }

  if (method === PAYMENT_METHODS.NAGAD && env.payments.nagad.baseUrl) {
    return {
      ...base,
      checkoutUrl: `${env.payments.nagad.baseUrl}/checkout`,
      mode: 'provider'
    };
  }

  return {
    ...base,
    checkoutUrl: null,
    mode: 'manual'
  };
}
