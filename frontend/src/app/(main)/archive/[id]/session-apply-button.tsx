"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";

import {
  applyToSession,
  type SessionApplicationState,
} from "./actions";

const initialSessionApplicationState: SessionApplicationState = {
  ok: false,
  message: "",
};

export function SessionApplyButton({ sessionId }: { sessionId: string }) {
  const [state, action, pending] = useActionState(
    applyToSession.bind(null, sessionId),
    initialSessionApplicationState,
  );

  return (
    <form action={action}>
      <Button type="submit" className="w-full" disabled={state.ok} loading={pending} loadingLabel="신청 처리 중">
        {state.ok ? "신청 완료" : "세션 신청하기"}
      </Button>
      {state.message ? (
        <p
          role="status"
          className="mt-3 text-center [font-size:var(--sys-type-meta-size)] text-muted-foreground"
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
