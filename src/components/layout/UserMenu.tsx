import { Link } from "react-router-dom";
import { LayoutDashboard, LogIn, LogOut, Settings, Ticket, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Menu, MenuContent, MenuItem, MenuLinkItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { useAppAuth, useRequireSignIn } from "@/lib/auth";
import { cn } from "@/lib/utils";

/** `compact`: icon/avatar only (phone header). Otherwise a full-width row for the sidebar. */
export function UserMenu({ compact = false }: { compact?: boolean }) {
  const auth = useAppAuth();
  const requireSignIn = useRequireSignIn();

  if (!auth.isSignedIn || !auth.user)
    return compact ? (
      <Button size="icon-sm" onClick={requireSignIn} disabled={!auth.isLoaded} aria-label="Увійти">
        <LogIn />
      </Button>
    ) : (
      <Button className="w-full" onClick={requireSignIn} disabled={!auth.isLoaded}>
        <LogIn /> Увійти
      </Button>
    );

  const { user } = auth;
  return (
    <Menu>
      <MenuTrigger
        aria-label="Меню користувача"
        className={cn(
          "flex min-w-0 items-center gap-3 rounded-full text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
          !compact && "w-full p-1.5 pr-3 hover:bg-accent data-[popup-open]:bg-accent"
        )}
      >
        <Avatar className={compact ? "size-9" : "size-9"}>
          <AvatarImage src={user.avatar} alt="" />
          <AvatarFallback>{user.name[0]}</AvatarFallback>
        </Avatar>
        {!compact && (
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium">{user.name}</span>
            <span className="block truncate text-xs text-muted-foreground">{user.email}</span>
          </span>
        )}
      </MenuTrigger>
      <MenuContent side={compact ? "bottom" : "top"} align={compact ? "end" : "start"}>
        <div className="px-3 py-2">
          <div className="truncate text-sm font-medium">{user.name}</div>
          <div className="truncate text-xs text-muted-foreground">{user.email}</div>
        </div>
        <MenuSeparator />
        <MenuLinkItem render={<Link to="/profile" />}><User /> Профіль</MenuLinkItem>
        <MenuLinkItem render={<Link to="/profile?tab=bookings" />}><Ticket /> Мої квитки</MenuLinkItem>
        {auth.isAdmin && <MenuLinkItem render={<Link to="/admin" />}><LayoutDashboard /> Адмінка</MenuLinkItem>}
        <MenuItem onClick={auth.openProfile}><Settings /> Акаунт і безпека</MenuItem>
        <MenuSeparator />
        <MenuItem onClick={auth.signOut} className="text-destructive [&_svg]:text-destructive"><LogOut /> Вийти</MenuItem>
      </MenuContent>
    </Menu>
  );
}
