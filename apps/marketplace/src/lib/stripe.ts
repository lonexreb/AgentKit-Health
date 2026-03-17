import Stripe from "stripe";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY ?? "";

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: "2024-06-20",
});

export async function createCheckoutSession({
  agentId,
  agentName,
  priceInCents,
  successUrl,
  cancelUrl,
}: {
  agentId: string;
  agentName: string;
  priceInCents: number;
  successUrl: string;
  cancelUrl: string;
}) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: agentName,
            description: `AgentKit Health - ${agentName} Template`,
          },
          unit_amount: priceInCents,
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: { agentId },
  });

  return session;
}
