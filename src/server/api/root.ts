/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
import { router, publicProcedure } from "./trpc";
import jwt from "jsonwebtoken";

// TODO: In production, this should be stored securely as an environment variable
const TOURTRACKR_API_KEY = process.env.TOURTRACKR_API_KEY;

if (!TOURTRACKR_API_KEY) {
  throw new Error("TOURTRACKR_API_KEY is not set");
}

export const appRouter = router({
  getJwt: publicProcedure.query(() => {
    // Calculate expiration time: 1 week from now (in seconds)
    const oneWeekInSeconds = 7 * 24 * 60 * 60; // 7 days * 24 hours * 60 minutes * 60 seconds
    const currentTimeInSeconds = Math.floor(Date.now() / 1000);
    const expirationTime = currentTimeInSeconds + oneWeekInSeconds;

    const payload = {
      destination: "dashboard",
      source: "civic",
      exp: expirationTime,
      office_identifier: "XX99",
      email_address: "julian@get-civic.com",
    };

    // Generate JWT token using HS256 algorithm
    const token = jwt.sign(payload, TOURTRACKR_API_KEY, {
      algorithm: "HS256",
      noTimestamp: true, // Since we're using exp in the payload itself
    });

    return token;
  }),
});

// export type definition of API
export type AppRouter = typeof appRouter;
