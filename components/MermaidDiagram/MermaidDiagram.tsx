import React, { useEffect, useId, useRef, useState } from 'react';

type Props = {
  chart: string;
  title?: string;
  caption?: string;
};

/**
 * Client-side Mermaid renderer (CDN). No npm dependency required.
 * Renders architecture / flow diagrams inside project case-study pages.
 */
const MermaidDiagram = ({ chart, title, caption }: Props): JSX.Element => {
  const reactId = useId().replace(/:/g, '');
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const ensureMermaid = async () => {
      const w = window as Window & { mermaid?: any };
      if (!w.mermaid) {
        await new Promise<void>((resolve, reject) => {
          const existing = document.querySelector<HTMLScriptElement>('script[data-mermaid-cdn]');
          if (existing) {
            existing.addEventListener('load', () => resolve());
            existing.addEventListener('error', () => reject(new Error('Mermaid failed to load')));
            return;
          }
          const script = document.createElement('script');
          script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js';
          script.async = true;
          script.dataset.mermaidCdn = 'true';
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Mermaid failed to load'));
          document.head.appendChild(script);
        });
      }

      if (cancelled) return;
      const mermaid = (window as Window & { mermaid?: any }).mermaid;
      if (!mermaid) throw new Error('Mermaid unavailable');

      mermaid.initialize({
        startOnLoad: false,
        theme: 'neutral',
        securityLevel: 'strict',
        fontFamily: 'Segoe UI Variable, Inter, system-ui, sans-serif',
        flowchart: { curve: 'basis', htmlLabels: true },
      });

      const id = `mermaid-${reactId}-${Math.random().toString(36).slice(2, 8)}`;
      const { svg } = await mermaid.render(id, chart.trim());
      if (cancelled || !containerRef.current) return;
      containerRef.current.innerHTML = svg;
      setReady(true);
      setError(null);
    };

    ensureMermaid().catch((err) => {
      if (!cancelled) {
        setError(err?.message || 'Unable to render diagram');
        setReady(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [chart, reactId]);

  return (
    <figure className="project-mermaid">
      {title ? <figcaption className="project-mermaid__title">{title}</figcaption> : null}
      <div
        className={`project-mermaid__canvas${ready ? ' is-ready' : ''}`}
        ref={containerRef}
        role="img"
        aria-label={title || 'Architecture diagram'}
      />
      {error ? (
        <pre className="project-mermaid__fallback" aria-label="Diagram source">
          {chart.trim()}
        </pre>
      ) : null}
      {caption ? <p className="project-mermaid__caption">{caption}</p> : null}
    </figure>
  );
};

export default MermaidDiagram;
