import type { ReactNode } from "react";
import styles from "./Specimens.module.css";

type Scene = {
  title: string;
  detail: string;
  drawing: ReactNode;
};

// Keep labels in HTML so they wrap independently of the illustrations.
// A single ordered list serves small screens, desktop and screen readers.
function Sequence({ scenes }: { scenes: [Scene, Scene, Scene] }) {
  return (
    <ol className={styles.sequence}>
      {scenes.map(({ title, detail, drawing }) => (
        <li key={title}>
          <div className={styles.art}>
            <svg viewBox="0 0 180 100" aria-hidden="true">
              {drawing}
            </svg>
          </div>
          <strong>{title}</strong>
          <span>{detail}</span>
        </li>
      ))}
    </ol>
  );
}

function Seal({ x, y }: { x: number; y: number }) {
  return (
    <g className={styles.finish}>
      <circle cx={x} cy={y} r="13" className={styles.solid} />
      <path d={`M${x - 6} ${y} l4 4 8 -9`} stroke="var(--bg)" strokeWidth="2.6" />
    </g>
  );
}

export function FidamySpecimen() {
  return (
    <Sequence scenes={[
      {
        title: "Retail checkout",
        detail: "Device insurance at three retailers",
        drawing: (
          <>
            <g className={styles.ink}>
              <rect x="34" y="12" width="104" height="75" rx="6" />
              <path d="M34 28h104 M43 20h1m6 0h1m6 0h1" />
              <rect x="47" y="38" width="22" height="38" rx="4" />
              <path d="M55 71h6 M81 43h38 M81 51h24 M81 63h19 M81 69h13" />
            </g>
            <g className={styles.finish}>
              <path className={styles.paper} d="M131 43q9 7 20 8v14q0 15-20 24-20-9-20-24V51q11-1 20-8Z" />
              <path className={styles.wash} d="M131 43q9 7 20 8v14q0 15-20 24-20-9-20-24V51q11-1 20-8Z" />
              <path className={styles.accent} d="M122 64l6 6 12-13" strokeWidth="3" />
            </g>
          </>
        ),
      },
      {
        title: "Six steps to four",
        detail: "Each version cleared with NN and the regulator",
        drawing: (
          <>
            {[6, 5, 4].map((steps, row) => (
              <g key={steps} className={row === 2 ? styles.finish : styles.ink}>
                <path className={styles.faint} d={`M28 ${24 + 26 * row}h${24 * (steps - 1)}`} />
                {Array.from({ length: steps }, (_, i) => (
                  <circle key={i} cx={28 + 24 * i} cy={24 + row * 26} r="6"
                    className={row === 2 ? styles.solid : styles.paper} />
                ))}
              </g>
            ))}
            <path className={styles.faint} d="M160 24l-42 52h22" strokeDasharray="3 5" />
            <Seal x={148} y={76} />
          </>
        ),
      },
      {
        title: "Checkout conversion",
        detail: "From about 20% to 67%",
        drawing: (
          <>
            <g className={styles.ink}>
              <path d="M18 10v76h145" />
              <path className={styles.faint} d="M18 30h144 M18 57h144" />
              <path className={styles.paper} d="M34 86V66h36v20Z" />
            </g>
            <g className={styles.finish}>
              <path className={styles.wash} d="M100 86V19h36v67Z" />
              <path className={styles.accent} d="M100 19h36" strokeWidth="3" />
              <path d="M49 49q11-22 36-25m-11-6 12 6-7 11" />
            </g>
          </>
        ),
      },
    ]} />
  );
}

function TeamMember({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="5.6" cy="-6" className={styles.paper} />
      <path d="M-9 10V7a9 8 0 0 1 18 0v3Z" className={styles.paper} />
    </g>
  );
}

export function DroobiSpecimen() {
  return (
    <Sequence scenes={[
      {
        title: "Ten engineers",
        detail: "I led four disciplines from Doha",
        drawing: (
          <>
            {[28, 61].map(y => (
              <g key={y} className={styles.ink}>
                {[32, 61, 90, 119, 148].map(x => <TeamMember key={x} x={x} y={y} />)}
              </g>
            ))}
            <path className={styles.finish} d="M23 79v5h134v-5M90 84v8" />
          </>
        ),
      },
      {
        title: "Hosted in Qatar",
        detail: "An onshore Ooredoo data centre",
        drawing: (
          <>
            <g className={styles.ink}>
              <path d="M21 88h134 M54 81v7m53-7v7" />
              {[16, 38, 60].map(y => (
                <g key={y}>
                  <rect x="40" y={y} width="81" height="21" rx="3" />
                  <path d={`M49 ${y+10}h2m5 0h2m6 0h2m17 0h24`} />
                </g>
              ))}
            </g>
            <g className={styles.finish}>
              <path className={styles.paper} d="M126 68Q103 42 103 29a23 23 0 1 1 46 0q0 13-23 39Z" />
              <path className={styles.wash} d="M126 68Q103 42 103 29a23 23 0 1 1 46 0q0 13-23 39Z" />
              <circle className={styles.paper} cx="126" cy="29" r="8" />
            </g>
          </>
        ),
      },
      {
        title: "Two hospitals",
        detail: "About 10,000 patients in Doha",
        drawing: (
          <>
            <g className={styles.ink}>
              <path d="M14 87h152 M25 86V42h38 M117 42h38v44 M63 86V14h54v72 M79 86V65h22v21 M90 65v21" />
              {[35,49,126,140].map(x => <path key={x} d={`M${x} 53h5m-5 11h5m-5 11h5`} />)}
              <path d="M74 54h32" />
            </g>
            <path className={styles.solid + " " + styles.finish} d="M86 22h8v8h8v8h-8v8h-8v-8h-8v-8h8Z" />
          </>
        ),
      },
    ]} />
  );
}

function Boat() {
  return (
    <>
      <g className={styles.ink}>
        <path d="M18 63h143l-26 19H31Z M46 63l12-22h53l23 22 M68 41l8-13h24l10 13 M86 28V12l18 5-18 5" />
        <path d="M64 49h17v7H60ZM89 49h18l8 7H89Z M147 62v-9h8 M20 88q7-4 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0" />
        <path d="M54 63v19 M90 63v19 M126 63v19" />
      </g>
      <path className={styles.solid + " " + styles.finish} d="M18 63h36v19H31Z" />
    </>
  );
}

export function MustaaSpecimen() {
  return (
    <Sequence scenes={[
      {
        title: "One yacht",
        detail: "Up to four ownership shares",
        drawing: <Boat />,
      },
      {
        title: "Tradable days",
        detail: "One token represents one day on the water",
        drawing: (
          <>
            <g className={styles.ink}>
              <circle cx="55" cy="50" r="26" />
              <circle cx="55" cy="50" r="20" />
              <path d="M50 46l6-5v18m-6 0h12 M101 30h49v44h-49Z M101 43h49 M112 24v11m27-11v11" />
              {[110,123,136].map(x => <path key={x} d={`M${x} 53h5m-5 11h5`} />)}
            </g>
            <g className={styles.finish}>
              <path d="M62 15Q90 2 117 16m-11 2 12-2-5-10 M117 84Q90 98 62 84m11-2-12 2 5 10" />
              <rect x="120" y="48" width="11" height="10" rx="2" className={styles.solid} />
            </g>
          </>
        ),
      },
      {
        title: "One booking",
        detail: "A reserved date can’t be booked twice",
        drawing: (
          <>
            <g className={styles.ink}>
              <rect x="42" y="18" width="93" height="68" rx="6" />
              <path d="M42 35h93 M60 10v16m56-16v16" />
              {[54,71,88,105,122].map(x => <path key={x} d={`M${x} 47h3m-3 13h3m-3 13h3`} />)}
            </g>
            <g className={styles.finish}>
              <rect className={styles.solid} x="66" y="53" width="13" height="13" rx="2" />
              <path className={styles.paper} d="M117 65V55a12 12 0 0 1 24 0v10h-6V55a6 6 0 0 0-12 0v10Z" />
              <rect className={styles.solid} x="110" y="62" width="38" height="29" rx="5" />
              <path d="M129 73v7" strokeWidth="4" stroke="var(--bg)" />
            </g>
          </>
        ),
      },
    ]} />
  );
}

export function AbuDhabiSpecimen() {
  return (
    <Sequence scenes={[
      {
        title: "One visa ID",
        detail: "Issued before the flight",
        drawing: (
          <>
            <g className={styles.ink}>
              <rect x="39" y="11" width="59" height="76" rx="5" />
              <circle cx="68" cy="43" r="18" />
              <ellipse cx="68" cy="43" rx="8" ry="18" />
              <path d="M50 43h36 M54 33q14 6 28 0 M54 53q14-6 28 0 M56 72h24" />
            </g>
            <g className={styles.finish}>
              <rect x="81" y="38" width="68" height="42" rx="5" className={styles.paper} />
              <circle cx="97" cy="54" r="5" />
              <path d="M89 69a8 7 0 0 1 16 0M115 52h24m-24 8h20m-20 8h15" />
            </g>
          </>
        ),
      },
      {
        title: "Proof uploaded",
        detail: "Even on a 2G connection",
        drawing: (
          <>
            <g className={styles.ink}>
              <path d="M42 12h51l18 18v55H42Z M93 12v18h18 M54 28h23 M54 42h42 M54 51h42 M54 60h22 M54 69h22" />
              <path d="M124 34v-4m8 4V24m8 10V18" strokeWidth="3" />
            </g>
            <g className={styles.finish}>
              <circle className={styles.solid} cx="115" cy="68" r="23" />
              <path stroke="var(--bg)" d="M115 79V56m-9 9 9-9 9 9" strokeWidth="2.8" />
            </g>
          </>
        ),
      },
      {
        title: "Passport scan",
        detail: "The e-gate or officer checks the record",
        drawing: (
          <>
            <g className={styles.ink}>
              <path d="M14 87h151 M47 12H30v75h17Z M133 12h17v75h-17Z M47 59l16-17v22L47 77 M133 59l-16-17v22l16 13Z" />
              <path d="M34 23h9 M137 23h9 M35 28h7" />
              <circle cx="88" cy="25" r="7" />
              <path d="M77 81l9-24V40q0-6 5-6l12 15 8 2m-6 30-7-15-12-9m0-16-11 8-5 12" strokeWidth="3" />
            </g>
            <Seal x={140} y={23} />
          </>
        ),
      },
    ]} />
  );
}
