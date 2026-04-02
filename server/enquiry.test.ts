import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("enquiry.submit", () => {
  it("should accept valid enquiry data", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.enquiry.submit({
      name: "John Doe",
      email: "john@example.com",
      phone: "+971501234567",
      company: "Tech Corp",
      serviceType: "it_services",
      message: "Need IT support",
    });

    expect(result).toBeDefined();
  });

  it("should handle missing optional fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.enquiry.submit({
      name: "Jane Doe",
      email: "jane@example.com",
      phone: "+971501234567",
      serviceType: "fire_safety",
    });

    expect(result).toBeDefined();
  });

  it("should accept both service types", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.enquiry.submit({
      name: "Both Services",
      email: "both@example.com",
      phone: "+971501234567",
      serviceType: "both",
    });

    expect(result).toBeDefined();
  });
});

describe("portfolio.getClients", () => {
  it("should return portfolio clients", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.portfolio.getClients();

    expect(Array.isArray(result)).toBe(true);
  });
});
