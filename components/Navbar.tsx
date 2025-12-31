"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";

export function Navbar() {
  const { user, logout, token, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const linkClass = (path: string) =>
    `rounded px-3 py-2 text-sm font-medium ${
      pathname === path
        ? "bg-zinc-900 text-white"
        : "text-zinc-800 hover:bg-zinc-100"
    }`;

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold text-zinc-900">
          TitikTemu
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/" className={linkClass("/")}>
            Events
          </Link>
          {!loading && !token && (
            <>
              <Link href="/login" className={linkClass("/login")}>
                Login
              </Link>
              <Link href="/register" className={linkClass("/register")}>
                Register
              </Link>
            </>
          )}
          {!loading && token && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-700">
                {user ? `${user.name} (${user.role})` : "Memuat..."}
              </span>
              <button
                onClick={handleLogout}
                className="rounded bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800"
              >
                Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
