import Stripe from "stripe"
import { prisma } from "../config/database"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-12-15.clover",
})

export class StripeService {
  async createCustomer(userId: string, email: string, name?: string) {
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: { userId },
    })

    await prisma.user.update({
      where: { id: userId },
      data: { stripeCustomerId: customer.id },
    })

    return customer
  }

  async createCheckoutSession(customerId: string, priceId: string, userId: string) {
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: "subscription",
      success_url: `${process.env.FRONTEND_URL}/dashboard/settings/subscription?success=true`,
      cancel_url: `${process.env.FRONTEND_URL}/dashboard/settings/subscription?canceled=true`,
      metadata: { userId },
    })

    return session
  }

  async createPortalSession(customerId: string) {
    return stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${process.env.FRONTEND_URL}/dashboard/settings/subscription`,
    })
  }

  async handleWebhook(event: Stripe.Event) {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session
        await this.handleSubscriptionCreated(session)
        break
      }
      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription
        await this.handleSubscriptionUpdate(subscription)
        break
      }
    }
  }

  private async handleSubscriptionCreated(session: Stripe.Checkout.Session) {
    const userId = session.metadata?.userId
    if (!userId) return

    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string
    )

    const priceId = subscription.items.data[0]?.price.id
    const tier = this.getTierFromPriceId(priceId)

    const periodEnd = (subscription as any).current_period_end as number | undefined

    await prisma.user.update({
      where: { id: userId },
      data: {
        subscriptionTier: tier,
        subscriptionStatus: subscription.status === "active" ? "active" : "inactive",
        subscriptionCurrentPeriodEnd: periodEnd 
          ? new Date(periodEnd * 1000)
          : null,
        stripeSubscriptionId: subscription.id,
      },
    })

    // Add credits based on tier
    await this.updateCreditsForTier(userId, tier)
  }

  private async handleSubscriptionUpdate(subscription: Stripe.Subscription) {
    const customer = await stripe.customers.retrieve(subscription.customer as string)
    const userId = (customer as Stripe.Customer).metadata?.userId
    if (!userId) return

    const priceId = subscription.items.data[0]?.price.id
    const tier = this.getTierFromPriceId(priceId)

    const periodEnd = (subscription as any).current_period_end as number | undefined

    await prisma.user.update({
      where: { id: userId },
      data: {
        subscriptionTier: subscription.status === "active" ? tier : "free",
        subscriptionStatus: subscription.status === "active" ? "active" : "inactive",
        subscriptionCurrentPeriodEnd: periodEnd
          ? new Date(periodEnd * 1000)
          : null,
      },
    })
  }

  private getTierFromPriceId(priceId: string): string {
    // Map Stripe price IDs to tiers
    const tierMap: Record<string, string> = {
      [process.env.STRIPE_PRICE_ID_PRO || ""]: "pro",
      [process.env.STRIPE_PRICE_ID_ENTERPRISE || ""]: "enterprise",
    }
    return tierMap[priceId] || "free"
  }

  private async updateCreditsForTier(userId: string, tier: string) {
    const creditMap: Record<string, number> = {
      free: 5,
      pro: 100,
      enterprise: 1000,
    }

    const credits = creditMap[tier] || 5

    await prisma.user.update({
      where: { id: userId },
      data: {
        creditsRemaining: credits,
        creditsTotal: credits,
      },
    })
  }
}

export const stripeService = new StripeService()

