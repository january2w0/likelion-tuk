"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

// Local-only interaction: exercise pending behavior without writing product data.
export function LoadingButtonDemo() {
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return (
    <>
      <Button
        type="button"
        variant="secondary"
        loading={loading}
        loadingLabel="저장 중…"
        onClick={() => {
          if (timer.current) return;
          setLoading(true);
          timer.current = setTimeout(() => {
            setLoading(false);
            setCompleted((count) => count + 1);
            timer.current = null;
          }, 1500);
        }}
      >
        저장 예제
      </Button>
      <span className="sr-only left-0 top-0" role="status">
        {completed > 0 ? `저장 예제 ${completed}회 완료` : ""}
      </span>
    </>
  );
}
