import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";

export default function BusinessHomePage() {
  return (
    <div className="space-y-6">
      <DemoBanner context="Merchant Portal Preview — Multi-tenant RBAC and live settlement require backend integration." />
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Kynova Business Portal</CardTitle>
          <CardDescription>
            Manage merchant collections, payment links, customer invoices, and settlement reports.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Link href="/business/overview">
            <Button className="gap-1.5">
              Open Overview <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/business/payment-links">
            <Button variant="outline">Payment Links</Button>
          </Link>
          <Link href="/business/invoices">
            <Button variant="outline">Invoices</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
