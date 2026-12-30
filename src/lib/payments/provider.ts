/** Integration point. Implement this with Stripe (or similar) using hosted fields so card data never touches this server. */
export interface PaymentProvider {
  readonly live: boolean;
  createPayment(input: { orderId: string; amountUsdCents: number; method: string }): Promise<{ status: 'demo' | 'requires_action'; redirectUrl?: string }>;
}

export const paymentProvider: PaymentProvider = {
  live: false,
  async createPayment() { return { status: 'demo' }; },
};
