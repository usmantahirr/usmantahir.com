import type { ReactNode } from "react";
import styles from "./HomepageSketches.module.css";

function Sketch({ title, children }: { title: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 218" role="img" aria-label={title} className={styles.page}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
        <path className={styles.paper} d="M5 5 Q201 3 394 6 L396 212 Q204 215 5 212 Q3 110 5 5Z" />
        <path opacity=".5" d="M5 37 Q199 39 395 36 M8 210 8 103 M392 7 272 7"/>
        <g className={styles.smaller}>
          <text x="21" y="26" fontStyle="italic" fontFamily="Georgia, serif" fontSize="16">Usman Tahir</text>
          <text x="377" y="26" textAnchor="end">Work　　 CV ↓</text>
        </g>
        {children}
      </g>
    </svg>
  );
}

function WorkLink({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <text className={styles.smaller}>See my work ↓</text>
      <path d="M-1 5 Q42 3 92 5" />
    </g>
  );
}

function Invitation() {
  return (
    <Sketch title="Bring me a hard problem. A centred invitation with my role above it and a single link to see my work.">
      <g textAnchor="middle">
        <text className={styles.smaller} x="200" y="77">Senior Product Engineer</text>
        <text className={styles.headline} x="200" y="112">Bring me a hard problem.</text>
      </g>
      <path opacity=".48" d="M96 134 Q183 132 301 135 M122 143 276 144" />
      <WorkLink x={154} y={179} />
    </Sketch>
  );
}

function Question() {
  return (
    <Sketch title="I have a habit of turning questions into products. The heading sits above a sketched boat and a question about unused sailing days.">
      <text className={styles.headline} x="23" y="73" fontSize="23">
        I have a habit of turning
        <tspan x="23" dy="25">questions into products.</tspan>
      </text>
      <g transform="translate(24 110)">
        <path d="M8 40 Q44 43 85 37 L73 51 24 53 8 40Z M48 40 47 0 17 35 44 34 M51 3 Q68 16 76 32 L52 34Z" />
        <path opacity=".56" d="M41 14 29 32 M43 21 36 33 M16 44 76 42 M21 47 74 45 M0 57 q9 -4 18 0 t19 0 t18 0 t18 0 t20 0 M22 63 68 62" />
      </g>
      <text className={styles.smaller} x="142" y="134" fontStyle="italic" fontSize="16">
        What happens to the days
        <tspan x="142" dy="20">you don’t use?</tspan>
      </text>
      <WorkLink x={142} y={188} />
    </Sketch>
  );
}

function Studio() {
  return (
    <Sketch title="Yachts, hospitals and a gym coach. My role and headline sit on the left. On the right I’m sketching at a desk with the cats by the window.">
      <text className={styles.smaller} x="22" y="75">Senior Product Engineer</text>
      <text className={styles.headline} x="22" y="107" fontSize="22">
        Yachts, hospitals
        <tspan x="22" dy="28">and a gym coach.</tspan>
      </text>
      <path opacity=".48" d="M22 151 Q91 149 194 151 M22 159 158 160" />
      <WorkLink x={22} y={189} />
      <g transform="translate(218 38)">
        {/* Window, canal houses and the cat on the sill. */}
        <g opacity=".55">
          <path d="M47 1 46 98 175 97 M51 1 50 93 175 92 M52 28 175 27 M129 0 130 91 M52 77 176 78" />
          <path d="M55 76 55 56 65 45 76 56 76 76 M78 70 78 46 84 46 84 39 92 39 92 46 98 46 M132 71 132 50 143 39 155 50 155 68 M60 60v5m8-5v5m69-10v5m7-5v5" />
        </g>
        <path className={styles.paper} d="M141 91 Q136 79 146 67 L144 56 151 60 158 55 158 66 Q169 85 162 91Z" />
        <path d="M159 89 Q177 87 169 78 M147 66h1m6-1h1 M142 67l-5 -2m5 5h-6" />
        {/* Lamp, the seated figure and a pencil over the notebook. */}
        <path d="M7 134h23m-13-1L9 79 34 57m-13 75L13 81 36 61 M29 57q17-13 26 7L31 75Z M37 73q7 8 13-5" />
        <path className={styles.paper} d="M88 76 Q70 81 63 107 L56 126 78 134 147 130 Q148 93 122 77 L111 71Z" />
        <path className={styles.paper} d="M87 49 Q78 56 81 65 L77 72 82 73 Q84 86 99 80 L102 88 Q115 90 119 78 L114 64 105 45Z" />
        <path d="M82 57 Q72 50 80 44 Q76 34 90 35 Q98 25 105 34 Q117 28 120 40 Q133 45 124 54 Q128 63 114 69 L108 60 Q101 66 99 52 Q91 57 88 52Z M84 44q1-8 9-5m6 5q6-10 12-1m1 9q6-8 8-2 M84 62l5 2m-5 4h1 M83 75q13 4 18-6 M92 85q9 19 29-3" />
        <path d="M82 96 76 115 57 133 M129 99q21 34-4 34l-31 1q-10-4-1-9l28-6 M87 130l-14-17 11 22 M83 129q-8-7-13 3 M61 138l42-2 10 12-54 1z M69 143l24-1" />
        {/* Desk, laptop and second cat. */}
        <path d="M0 134h63m61 1 51-1 M6 158q76-2 169 0 M20 159v13m135-14v14" />
        <path className={styles.paper} d="M9 112 40 114 49 142 19 141Z M19 141l13 6 36-2-19-3Z" />
        <path className={styles.paper} d="M120 144 Q113 139 118 130 L118 120 126 125 135 120 135 130 Q162 121 164 141 Q168 146 155 146Z" />
        <path d="M121 133h1m6-1h1m-6 4h2 M134 144q-4-6-10-2m24 1q23 2 22-12" />
      </g>
    </Sketch>
  );
}

export function HomepageSketches() {
  return (
    <figure className={styles.sheet}>
      <div className={styles.row}>
        <Invitation />
        <div><strong>Start with an invitation</strong>It’s easy to imagine replying. You’d have to scroll to see what I consider a hard problem.</div>
      </div>
      <div className={styles.row}>
        <Question />
        <div><strong>Show how I think</strong>You get to puzzle over a real decision with me. You might also wonder whether I work exclusively with boats.</div>
      </div>
      <div className={styles.row}>
        <Studio />
        <div><strong>Lead with the work</strong>You get a sense of the projects I’ve taken on. The details of each decision can wait until you pick a case study.</div>
      </div>
    </figure>
  );
}
