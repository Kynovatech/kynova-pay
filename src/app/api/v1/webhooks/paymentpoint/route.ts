import { NextResponse } from "next/server";
import { paymentService } from "@/services/payment.service";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const result = await paymentService.processWebhookAndSettle(
    "PAYMENTPOINT",
    rawBody,
    request.headers
  );

  if (result.error) {
    return NextResponse.json(
      { error: result.error, code: result.event.errorCode },
      { status: result.status }
    );
  }

  return NextResponse.json(
    {
      received: true,
      settled: result.settled,
      eventId: result.event.eventId,
      eventType: result.event.eventType,
    },
    { status: result.status }
  );
}
