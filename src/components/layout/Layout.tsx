import { Outlet, NavLink } from "react-router-dom";
import { TrendingUp, Wallet, PiggyBank, ArrowDownToLine, Banknote } from "lucide-react";
import { cn } from "~/lib/utils";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-background sticky top-0 z-10">
        <div className="container mx-auto">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6" />
              <h1 className="text-xl font-bold text-foreground">Investment Return Calculator</h1>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-t">
          <div className="container mx-auto px-4">
            <nav className="flex gap-1">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors hover:text-primary border-b-2",
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground"
                  )
                }
              >
                <Wallet className="h-4 w-4" />
                <span className="hidden sm:inline">Recurring Deposit</span>
                <span className="sm:hidden">RD</span>
              </NavLink>
              <NavLink
                to="/fd"
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors hover:text-primary border-b-2",
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground"
                  )
                }
              >
                <PiggyBank className="h-4 w-4" />
                <span className="hidden sm:inline">Fixed Deposit</span>
                <span className="sm:hidden">FD</span>
              </NavLink>
              <NavLink
                to="/swp"
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors hover:text-primary border-b-2",
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground"
                  )
                }
              >
                <ArrowDownToLine className="h-4 w-4" />
                <span className="hidden sm:inline">SWP</span>
                <span className="sm:hidden">SWP</span>
              </NavLink>
              <NavLink
                to="/loan"
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors hover:text-primary border-b-2",
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground"
                  )
                }
              >
                <Banknote className="h-4 w-4" />
                <span className="hidden sm:inline">Loan</span>
                <span className="sm:hidden">Loan</span>
              </NavLink>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 max-w-5xl">
        <Outlet />
      </main>

      <footer className="mt-8">
        <div className="border-t border-border"></div>
        <div className="container mx-auto flex items-center justify-center gap-4 p-4">
          <p className="text-balance text-center text-sm leading-loose text-muted-foreground">
            &copy; {new Date().getFullYear()} Investment Return Calculator. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
