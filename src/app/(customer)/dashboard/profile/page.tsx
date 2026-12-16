import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { authService } from "@/services/auth.service";

export default async function ProfilePage() {
  const user = await authService.getCurrentUser();

  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card className="max-w-2xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Profile</CardTitle>
            <Badge variant="success">{user.kycTier.replace("_", " ")}</Badge>
          </div>
          <CardDescription>Personal identity and account details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="grid gap-1">
            <span className="text-xs text-slate-500">Full Name</span>
            <span className="font-medium text-slate-900">{user.fullName}</span>
          </div>
          <div className="grid gap-1">
            <span className="text-xs text-slate-500">Email</span>
            <span className="font-medium text-slate-900">{user.email}</span>
          </div>
          <div className="grid gap-1">
            <span className="text-xs text-slate-500">Phone</span>
            <span className="font-medium text-slate-900">{user.phone}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
