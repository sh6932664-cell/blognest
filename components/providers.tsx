
"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";

import { authClient } from "@/lib/auth-client";
import { queryClient } from "@/lib/query-client";
import { AuthProvider } from "@/components/auth/auth-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider
          authClient={authClient}
          navigate={({ to, replace }) =>
          replace ? router.replace(to) : router.push(to) } Link={Link}>
          {children}
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}