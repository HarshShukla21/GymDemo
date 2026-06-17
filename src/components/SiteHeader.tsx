import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { useStore } from "@/lib/store";

const dashPath = (role?: string) =>
  role === "admin" ? "/admin" : role === "trainer" ? "/trainer" : "/user";

export function SiteHeader() {
  const { currentUser } = useStore();
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          <a href="/#branches" className="transition-colors hover:text-foreground">Branches</a>
          <a href="/#pricing" className="transition-colors hover:text-foreground">Pricing</a>
          <a href="/#faq" className="transition-colors hover:text-foreground">FAQ</a>
          <a href="/#contact" className="transition-colors hover:text-foreground">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          {currentUser ? (
            <Button asChild variant="default">
              <Link to={dashPath(currentUser.role)}>Dashboard</Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost">
                <Link to="/auth" search={{ mode: "login" }}>Login</Link>
              </Button>
              <Button asChild>
                <Link to="/auth" search={{ mode: "register" }}>Join Now</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}