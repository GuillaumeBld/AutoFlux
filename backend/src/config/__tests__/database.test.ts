import { prisma } from "../database"

describe("Database Configuration", () => {
  it("should export prisma client", () => {
    expect(prisma).toBeDefined()
    expect(prisma.user).toBeDefined()
    expect(prisma.job).toBeDefined()
  })
})


