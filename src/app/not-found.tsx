import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { adminSiteBaseUrl } from "@/lib/site/admin-url";

export default function NotFound() {
  const adminBase = adminSiteBaseUrl();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-4 text-center">
      <ShieldCheck className="h-12 w-12 text-primary mb-4" />
      <h1 className="text-5xl font-bold text-black mb-2">404</h1>
      <p className="text-muted-foreground mb-6">
        The page you&apos;re looking for doesn&apos;t exist or you don&apos;t have access.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/">Back to home</Link>
        </Button>
        {adminBase ? (
          <Button variant="outline" asChild>
            <Link href={`${adminBase}/auth/login`}>Admin login</Link>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
