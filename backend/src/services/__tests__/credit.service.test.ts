import { CreditService } from "../credit.service"
import { prisma } from "../../config/database"

jest.mock("../../config/database", () => ({
  prisma: {
    user: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  },
}))

describe("CreditService", () => {
  let creditService: CreditService

  beforeEach(() => {
    creditService = new CreditService()
    jest.clearAllMocks()
  })

  describe("hasCredits", () => {
    it("should return true for enterprise tier regardless of credits", async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        creditsRemaining: 0,
        subscriptionTier: "enterprise",
      })

      const result = await creditService.hasCredits("user-id", 10)
      expect(result).toBe(true)
    })

    it("should return true when user has sufficient credits", async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        creditsRemaining: 10,
        subscriptionTier: "pro",
      })

      const result = await creditService.hasCredits("user-id", 5)
      expect(result).toBe(true)
    })

    it("should return false when user has insufficient credits", async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        creditsRemaining: 3,
        subscriptionTier: "pro",
      })

      const result = await creditService.hasCredits("user-id", 5)
      expect(result).toBe(false)
    })
  })

  describe("checkAndDeduct", () => {
    it("should allow unlimited credits for enterprise tier", async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        creditsRemaining: 0,
        subscriptionTier: "enterprise",
      })

      const result = await creditService.checkAndDeduct("user-id", 100)
      expect(result).toBe(true)
      expect(prisma.user.update).not.toHaveBeenCalled()
    })

    it("should deduct credits and return true when sufficient", async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        creditsRemaining: 10,
        subscriptionTier: "pro",
      })
      ;(prisma.user.update as jest.Mock).mockResolvedValue({})

      const result = await creditService.checkAndDeduct("user-id", 3)
      expect(result).toBe(true)
      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: "user-id" },
        data: { creditsRemaining: { decrement: 3 } },
      })
    })

    it("should return false when insufficient credits", async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        creditsRemaining: 2,
        subscriptionTier: "pro",
      })

      const result = await creditService.checkAndDeduct("user-id", 5)
      expect(result).toBe(false)
      expect(prisma.user.update).not.toHaveBeenCalled()
    })
  })
})


