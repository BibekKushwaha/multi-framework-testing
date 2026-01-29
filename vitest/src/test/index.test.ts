import { describe, expect, it, vi } from 'vitest';
import request from "supertest";
import { app } from "../index.js";
import { prisma } from '../db.js';
import type { DeepMockProxy } from 'vitest-mock-extended';
import type { PrismaClient } from '../generated/prisma/client.js';

vi.mock("../db.js");

const prismaMock = prisma as unknown as DeepMockProxy<PrismaClient>;

describe("POST /sum", () => {
  it("should return the sum of two numbers", async () => {
    // Mock the prisma.sum.create method
    prismaMock.sum.create.mockResolvedValue({
      id: 1,
      a: 1,
      b: 2,
      result: 3
    } as any);
    vi.spyOn(prisma.sum, "create");
    const res = await request(app).post("/sum").send({
      a: 1,
      b: 2
    });
     expect(prisma.sum.create).toHaveBeenCalledWith({
      data: {
        a: 1,
        b: 2,
        result: 3
        }
    })
    expect(res.statusCode).toBe(200);
    expect(res.body.answer).toBe(3);
  });

  it("should return 411 if no inputs are provided", async () => {
    const res = await request(app).post("/sum").send({});
    expect(res.statusCode).toBe(411);
    expect(res.body.message).toBe("Incorrect inputs");
  });

});

describe("GET /sum", () => {
  it("should return the sum of two numbers", async () => {
    const res = await request(app)
      .get("/sum")
      .set({
        a: "1",
        b: "2"
      })
      .send();
    expect(res.statusCode).toBe(200);
    expect(res.body.answer).toBe(3);
  });

  it("should return 411 if no inputs are provided", async () => {
    const res = await request(app)
      .get("/sum").send();
    expect(res.statusCode).toBe(411);
  });

});