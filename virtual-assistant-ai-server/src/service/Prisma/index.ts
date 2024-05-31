import { PrismaClient } from '@prisma/client'
/**
 * Prisma Singleton, maintain prisma db connection from this class
 */
export class Prisma {
  private static prismaClient: PrismaClient

  public static async build(): Promise<Prisma> {
    if (!this.prismaClient) {
      this.prismaClient = new PrismaClient()
    }
    return this
  }

  public static get client(): PrismaClient {
    if (!this.prismaClient) {
      throw new Error('Prisma instance is not instantiated yet')
    }
    return this.prismaClient
  }
}
