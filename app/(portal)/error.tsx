"use client";

import { ErrorScreen } from "@/components/common/error-screen";

export default function PortalError({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorScreen error={error} retry={retry} homeHref="/login" />;
}
