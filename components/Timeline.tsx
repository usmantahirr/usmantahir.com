"use client";

import { useState } from "react";

const ROWS = [
  {
    company: "Banzai",
    role: "Full-Stack Engineer, AI Platforms",
    engagement: "Freelance",
    year: "2025 to 2026",
    detail:
      "I built AI features for CreateStudio’s video editor and an internal sign-in service with NestJS and AWS Cognito. I also worked on Reach, Banzai’s event marketing platform.",
  },
  {
    company: "Nationale-Nederlanden",
    role: "Senior Full-Stack Engineer",
    year: "2022 to 2023",
    detail:
      "I built the frontend for a new mortgage application process, connecting it to the bank’s existing systems and government data.",
  },
  {
    company: "MobileLive",
    role: "Software Engineer III",
    year: "2017 to 2019",
    detail:
      "I led a team of five moving customer portal features from Freedom Mobile to Rogers and adapting the Node.js integrations.",
  },
  {
    company: "BlueEast (Orient Group)",
    role: "Software Engineer",
    year: "2016 to 2017",
    detail:
      "I built the Node.js backend for the first release of a home automation platform. We used MQTT to keep devices and the app in sync.",
  },
  {
    company: "Ebryx / FireEye",
    role: "Software Engineer",
    year: "2015 to 2016",
    detail:
      "I built the interface analysts used to monitor threats in real time alongside FireEye security appliances.",
  },
];

export function Timeline() {
  const [expanded, setExpanded] = useState<string[]>([]);
  const allOpen = expanded.length === ROWS.length;

  function toggle(company: string) {
    setExpanded((open) =>
      open.includes(company) ? open.filter((name) => name !== company) : [...open, company]
    );
  }

  return (
    <section className="section" id="career">
      <div className="wrap">
        <div className="sechead" data-enter="text">
          <h2 className="sectitle disp">Where else I’ve worked</h2>
          <button
            type="button"
            className="tltoggle"
            onClick={() => setExpanded(allOpen ? [] : ROWS.map((row) => row.company))}
            aria-expanded={allOpen}
            aria-controls="roles"
          >
            <span className="pm" aria-hidden="true">+</span>
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
        <div id="roles" className="tl">
          {ROWS.map(({ company, engagement, role, year, detail }, index) => {
            const open = expanded.includes(company);
            const id = `role-detail-${index}`;
            return (
              <div className="tlrow" key={company}>
                <button
                  type="button"
                  className="tlmain"
                  aria-expanded={open}
                  aria-controls={id}
                  onClick={() => toggle(company)}
                >
                  <span className="tlco">
                    {company}
                    {engagement && <small> · {engagement}</small>}
                  </span>
                  <span className="tlrole">{role}</span>
                  <span className="tlyear">{year}</span>
                  <span className="pm" aria-hidden="true">+</span>
                </button>
                <div className="tldetail" id={id} aria-hidden={!open}>
                  <span>{detail}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
