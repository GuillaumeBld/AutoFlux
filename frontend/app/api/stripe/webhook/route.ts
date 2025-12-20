import { NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { prisma } from "@/lib/prisma"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-12-15.clover",
})

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  const sig = req.headers.get("stripe-signature")
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  if (!webhookSecret || !sig) {
    return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 })
  }

  const body = await req.text()
  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret)
  } catch (err) {
    return NextResponse.json({ error: `Webhook Error: ${err}` }, { status: 400 })
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session
      const userId = session.metadata?.userId
      if (!userId) break

      const subscription = await stripe.subscriptions.retrieve(
        session.subscription as string
      )

      const priceId = subscription.items.data[0]?.price.id
      const tier = getTierFromPriceId(priceId)
      const credits = getCreditsForTier(tier)

      await prisma.user.update({
        where: { id: userId },
        data: {
          subscriptionTier: tier,
          subscriptionStatus: subscription.status === "active" ? "active" : "inactive",
          subscriptionCurrentPeriodEnd: subscription.current_period_end
            ? new Date(subscription.current_period_end * 1000)
            : null,
          stripeSubscriptionId: subscription.id,
          creditsRemaining: credits,
          creditsTotal: credits,
        },
      })
      break
    }
    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription
      const customer = await stripe.customers.retrieve(subscription.customer as string)
      const userId = (customer as Stripe.Customer).metadata?.userId
      if (!userId) break

      const priceId = subscription.items.data[0]?.price.id
      const tier = subscription.status === "active" ? getTierFromPriceId(priceId) : "free"

      await prisma.user.update({
        where: { id: userId },
        data: {
          subscriptionTier: tier,
          subscriptionStatus: subscription.status === "active" ? "active" : "inactive",
          subscriptionCurrentPeriodEnd: subscription.current_period_end
            ? new Date(subscription.current_period_end * 1000)
            : null,
        },
      })
      break
    }
  }

  return NextResponse.json({ received: true })
}

function getTierFromPriceId(priceId: string): string {
  const tierMap: Record<string, string> = {
    [process.env.STRIPE_PRICE_ID_PRO || ""]: "pro",
    [process.env.STRIPE_PRICE_ID_ENTERPRISE || ""]: "enterprise",
  }
  return tierMap[priceId] || "free"
}

function getCreditsForTier(tier: string): number {
  const creditMap: Record<string, number> = {
    free: 5,
    pro: 100,
    enterprise: 1000,
  }
  return creditMap[tier] || 5
}

