import Link from "next/link";
import { HelpCircle, LifeBuoy, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";

export default function SupportPage() {
  return (
    <FadeIn className="space-y-6">
      <DemoBanner />
      <div>
        <h2 className="text-2xl font-bold text-brand-navy">Help and Support</h2>
        <p className="text-sm text-slate-500">
          Guidance for first-time users, account recovery, and platform assistance.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-brand-purple" />
              Replay Product Tour
            </CardTitle>
            <CardDescription>
              Walk through Wallet, Payments, Campus Network, and Digital Services step by step.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/onboarding">
              <Button variant="outline" size="sm">
                Open Guided Onboarding
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LifeBuoy className="h-5 w-5 text-brand-purple" />
              Security & Recovery Help
            </CardTitle>
            <CardDescription>
              Need to reset your password or review active security controls?
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Link href="/dashboard/security">
              <Button variant="outline" size="sm">
                Security Settings
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="sm">Contact Support</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <HelpCircle className="h-4 w-4 text-brand-purple" />
            Frequently Asked Questions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-600">
          <div>
            <p className="font-semibold text-slate-900">Why do I see DEMO DATA badges?</p>
            <p className="mt-1">
              Milestone 1 &amp; Stage 02 preview the web experience using isolated demonstration data.
              Live deposits and transfers activate once the backend and licensed partners are
              connected.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">
              What is the difference between Available and Pending balance?
            </p>
            <p className="mt-1">
              Available balance represents cleared funds ready to spend, while Pending balance shows
              in-flight or unsettled transactions.
            </p>
          </div>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
