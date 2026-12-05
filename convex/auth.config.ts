// Clerk -> Convex: create a JWT template named "convex" in Clerk, add the claim
//   "role": "{{user.public_metadata.role}}"
// and set the issuer:  npx convex env set CLERK_JWT_ISSUER_DOMAIN https://xxx.clerk.accounts.dev
export default {
  providers: [{ domain: process.env.CLERK_JWT_ISSUER_DOMAIN, applicationID: "convex" }],
};
