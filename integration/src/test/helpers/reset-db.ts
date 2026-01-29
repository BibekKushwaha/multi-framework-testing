
import { PrismaClient } from "../../generated/prisma/client.js";
import "dotenv/config";
import { PrismaPg } from '@prisma/adapter-pg'

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set in environment variables");
}

const adapter = new PrismaPg({ 
  connectionString: process.env.DATABASE_URL as string
})

export const prisma = new PrismaClient({ adapter });

export default async () => {
  await prisma.$transaction([
    prisma.request.deleteMany(),
  ])
}