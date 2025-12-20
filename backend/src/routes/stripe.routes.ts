import { Router } from "express"
import { stripeService } from "../services/stripe.service"
import Stripe from "stripe"
import { prisma } from "../config/database"

const router = Router()

router.post("/create-checkout-session", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    const { priceId } = req.body
    if (!priceId) return res.status(400).json({ error: "Price ID required" })

    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user) return res.status(404).json({ error: "User not found" })

    let customerId = user.stripeCustomerId
    if (!customerId) {
      const customer = await stripeService.createCustomer(
        userId,
        user.email,
        user.name || undefined
      )
      customerId = customer.id
    }

    const session = await stripeService.createCheckoutSession(customerId, priceId, userId)

    res.json({ success: true, data: { sessionId: session.id, url: session.url } })
  } catch (error) {
    res.status(500).json({ error: "Internal server error" })
  }
})

router.post("/create-portal-session", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user?.stripeCustomerId) {
      return res.status(400).json({ error: "No active subscription" })
    }

    const session = await stripeService.createPortalSession(user.stripeCustomerId)

    res.json({ success: true, data: { url: session.url } })
  } catch (error) {
    res.status(500).json({ error: "Internal server error" })
  }
})

router.post("/webhook", async (req, res) => {
  const sig = req.headers["stripe-signature"] as string
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  if (!webhookSecret) {
    return res.status(500).json({ error: "Webhook secret not configured" })
  }

  let event: Stripe.Event

  try {
    const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY)
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret)
  } catch (err) {
    return res.status(400).json({ error: `Webhook Error: ${err}` })
  }

  await stripeService.handleWebhook(event)

  res.json({ received: true })
})

export default router


