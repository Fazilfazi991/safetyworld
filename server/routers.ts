import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  portfolio: router({
    getClients: publicProcedure.query(async () => {
      const { getPortfolioClients } = await import("./db");
      return getPortfolioClients();
    }),
  }),
  enquiry: router({
    submit: publicProcedure
      .input(
        (val: unknown) => {
          if (typeof val !== "object" || val === null) throw new Error("Invalid input");
          const obj = val as Record<string, unknown>;
          return {
            name: String(obj.name || ""),
            email: String(obj.email || ""),
            phone: String(obj.phone || ""),
            company: obj.company ? String(obj.company) : undefined,
            serviceType: String(obj.serviceType || "both"),
            message: obj.message ? String(obj.message) : undefined,
          };
        }
      )
      .mutation(async ({ input }) => {
        const { createEnquiry } = await import("./db");
        return createEnquiry({
          name: input.name,
          email: input.email,
          phone: input.phone,
          company: input.company,
          serviceType: input.serviceType as "it_services" | "fire_safety" | "both",
          message: input.message,
        });
      }),
  }),
});

export type AppRouter = typeof appRouter;
