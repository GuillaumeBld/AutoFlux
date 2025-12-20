/**
 * Database Configuration
 * 
 * Prisma Client is generated from the schema.prisma file.
 * This module exports a singleton instance of PrismaClient.
 * 
 * The DATABASE_URL is read from environment variables, which is
 * automatically set by Dokploy during deployment.
 */

import { PrismaClient } from '@prisma/client';

// Create a singleton instance of PrismaClient
const prismaClientSingleton = () => {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });
};

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;

// Prevent multiple instances of Prisma Client in development
export const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

if (process.env.NODE_ENV !== 'production') {
  globalThis.prismaGlobal = prisma;
}

export default prisma;


