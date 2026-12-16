import { Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_NOTIFICATIONS } from "@/lib/demo-data";
import { formatDateTime } from "@/lib/utils";

export default function NotificationsPage() {
  return (
    <div className="min-w-0 space-y-5">
      <h2 className="text-xl font-bold text-brand-navy dark:text-white sm:text-2xl">
        Notifications
      </h2>
      <div className="space-y-3">
        {DEMO_NOTIFICATIONS.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <CardHeader className="flex flex-col gap-2 pb-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="flex min-w-0 items-start gap-2.5">
                <Bell className="mt-0.5 h-4 w-4 shrink-0 text-brand-purple dark:text-purple-300" />
                <CardTitle className="min-w-0 break-words text-base leading-snug">
                  {item.title}
                </CardTitle>
              </div>
              <Badge variant={item.read ? "secondary" : "default"} className="w-fit shrink-0">
                {item.category}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              <p className="break-words">{item.message}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {formatDateTime(item.createdAt)}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
