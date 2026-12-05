import { createContext, useContext, type ReactNode } from "react";
import { toast } from "sonner";
import { ClerkProvider, useAuth, useClerk, useUser } from "@clerk/react";
import { ConvexProvider, ConvexReactClient, useQuery } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ukUA } from "@clerk/localizations";
import { api } from "@convex/_generated/api";

interface AppAuth {
  /** false when VITE_CLERK_PUBLISHABLE_KEY is missing: the catalog works, buying is disabled. */
  enabled: boolean;
  isLoaded: boolean;
  isSignedIn: boolean;
  isAdmin: boolean;
  user: { name: string; email: string; avatar?: string; joinedAt?: number } | null;
  signIn: () => void;
  openProfile: () => void;
  signOut: () => void;
}

const noop = () => {};
const DISABLED: AppAuth = { enabled: false, isLoaded: true, isSignedIn: false, isAdmin: false, user: null, signIn: noop, openProfile: noop, signOut: noop };
const Ctx = createContext<AppAuth>(DISABLED);
export const useAppAuth = () => useContext(Ctx);

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL as string);
const clerkKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined;

function ClerkBridge({ children }: { children: ReactNode }) {
  const { isLoaded, isSignedIn, user } = useUser();
  const clerk = useClerk();
  const me = useQuery(api.users.me);
  const value: AppAuth = {
    enabled: true,
    isLoaded,
    isSignedIn: !!isSignedIn,
    isAdmin: !!me?.isAdmin,
    user: user
      ? {
          name: user.fullName ?? user.username ?? user.primaryEmailAddress?.emailAddress ?? "Гість",
          email: user.primaryEmailAddress?.emailAddress ?? "",
          avatar: user.imageUrl,
          joinedAt: user.createdAt?.getTime(),
        }
      : null,
    signIn: () => clerk.openSignIn(),
    openProfile: () => clerk.openUserProfile(),
    signOut: () => void clerk.signOut(),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function AppProviders({ children }: { children: ReactNode }) {
  if (!clerkKey) {
    console.warn("VITE_CLERK_PUBLISHABLE_KEY is not set — sign-in and buying are disabled.");
    return <ConvexProvider client={convex}>{children}</ConvexProvider>;
  }
  return (
    <ClerkProvider publishableKey={clerkKey} localization={ukUA} afterSignOutUrl="/">
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <ClerkBridge>{children}</ClerkBridge>
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}

/** Returns a guard: true when signed in, otherwise opens Clerk sign-in (or explains it is not configured). */
export function useRequireSignIn() {
  const auth = useAppAuth();
  return () => {
    if (auth.isSignedIn) return true;
    if (auth.enabled) auth.signIn();
    else toast.info("Вхід ще не налаштовано", { description: "Додайте VITE_CLERK_PUBLISHABLE_KEY у .env.local" });
    return false;
  };
}
