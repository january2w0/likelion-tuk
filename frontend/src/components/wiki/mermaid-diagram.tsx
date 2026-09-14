"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { DocsCodeBlock } from "@/components/ui/docs-code-block";
import styles from "./wiki.module.css";

type MermaidDiagramProps = {
  code: string;
};

let renderQueue = Promise.resolve();

function enqueueRender<T>(render: () => Promise<T>) {
  const result = renderQueue.then(render, render);
  renderQueue = result.then(() => undefined, () => undefined);
  return result;
}

export function MermaidDiagram({ code }: MermaidDiagramProps) {
  const id = `mermaid-${useId().replaceAll(":", "")}`;
  const renderCount = useRef(0);
  const { resolvedTheme } = useTheme();
  const [svg, setSvg] = useState("");
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      setHasError(false);

      try {
        const renderId = `${id}-${renderCount.current += 1}`;
        const result = await enqueueRender(async () => {
          const { default: mermaid } = await import(
            "mermaid/dist/mermaid.esm.min.mjs"
          );
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: "strict",
            theme: resolvedTheme === "dark" ? "dark" : "default",
          });
          return mermaid.render(renderId, code);
        });

        if (!cancelled) {
          setSvg(result.svg);
        }
      } catch {
        if (!cancelled) {
          setSvg("");
          setHasError(true);
        }
      }
    }

    void renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [code, id, resolvedTheme]);

  if (hasError) {
    return (
      <div className={styles.mermaidError} role="alert">
        <p>Mermaid 문법을 확인해 주세요.</p>
        <DocsCodeBlock code={code} language="mermaid" />
      </div>
    );
  }

  return (
    <div
      className={styles.mermaidDiagram}
      role="img"
      aria-label="Mermaid 다이어그램"
      aria-busy={!svg}
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
    />
  );
}
