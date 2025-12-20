import { prisma } from "../config/database"

export class CreditService {
  async checkAndDeduct(userId: string, amount: number = 1): Promise<boolean> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { creditsRemaining: true, subscriptionTier: true },
    })

    if (!user) return false

    // Enterprise tier has unlimited credits
    if (user.subscriptionTier === "enterprise") return true

    if (user.creditsRemaining < amount) return false

    await prisma.user.update({
      where: { id: userId },
      data: { creditsRemaining: { decrement: amount } },
    })

    return true
  }

  async hasCredits(userId: string, amount: number = 1): Promise<boolean> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { creditsRemaining: true, subscriptionTier: true },
    })

    if (!user) return false
    if (user.subscriptionTier === "enterprise") return true

    return user.creditsRemaining >= amount
  }
}

export const creditService = new CreditService()


