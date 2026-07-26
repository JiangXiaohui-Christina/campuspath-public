"use client";

import { useState } from "react";

type View =
  | "overview"
  | "today"
  | "path"
  | "opportunities"
  | "profile"
  | "reflections"
  | "university";

const navigation: { id: View; label: string; marker: string }[] = [
  { id: "overview", label: "How it works", marker: "01" },
  { id: "today", label: "Today", marker: "02" },
  { id: "path", label: "My Path", marker: "03" },
  { id: "opportunities", label: "Opportunities", marker: "04" },
  { id: "profile", label: "My Context", marker: "05" },
  { id: "reflections", label: "Reflections", marker: "06" },
  { id: "university", label: "University Ops", marker: "07" },
];

type DialogContent = {
  eyebrow: string;
  title: string;
  body: string;
  confirmation?: string;
};

const checks = [
  { label: "Immigration", value: "NOL valid · official source checked", tone: "positive" },
  { label: "Capacity", value: "6 hours available", tone: "neutral" },
  { label: "Finance & housing", value: "Paid role · hall secured to May", tone: "positive" },
  { label: "Language & network", value: "English-ready · local mentor helpful", tone: "neutral" },
  { label: "Wellbeing", value: "2 rest blocks protected", tone: "positive" },
  { label: "Evidence", value: "Portfolio link missing", tone: "attention" },
];

const opportunities = [
  {
    match: "ELIGIBLE NOW",
    source: "VERIFIED SOURCE",
    category: "Internship",
    title: "Climate Product Design Intern",
    company: "GreenFoundry",
    meta: "12 weeks · Applications close 18 August",
    reasons: [
      "Eligible now under your current NOL",
      "Paid role fits your financial preference",
      "English is sufficient; Cantonese not required",
      "Closes your industry-evidence gap",
      "Fits your protected capacity",
    ],
    action: "See evidence & apply",
    featured: true,
  },
  {
    match: "NEEDS CONFIRMATION",
    source: "HKUST VERIFIED",
    category: "Competition",
    title: "Climate Innovation Challenge",
    company: "Entrepreneurship Center",
    meta: "Team competition · Starts in September",
    reasons: [
      "Strong portfolio value",
      "Low direct cost and no work-visa action",
      "Team availability still unconfirmed",
    ],
    action: "Check conditions",
    featured: false,
  },
  {
    match: "FUTURE ELIGIBLE",
    source: "FULL CATALOG",
    category: "Research",
    title: "Urban Systems Research Assistant",
    company: "Faculty Laboratory",
    meta: "Research role · 8 hours per week",
    reasons: [
      "Becomes reachable after the research-methods course",
      "Eight hours exceeds this week’s safe capacity",
      "Cantonese is preferred but not mandatory",
    ],
    action: "Explore",
    featured: false,
  },
];

const internationalContext = [
  {
    id: "immigration",
    label: "Immigration & work",
    value: "Student visa · NOL verified",
    status: "Verified",
    tone: "good",
    detail:
      "Degree-seeking MSc student. Part-time work is permitted within the current NOL period; study-related internships still require the applicable university process.",
    condition: "Recheck before every internship, paid role or visa-status change.",
    source: "Hong Kong Immigration Department",
    url: "https://www.immd.gov.hk/eng/faq/imm-policy-study.html",
    verified: "26 Jul 2026",
    review: "Before application",
  },
  {
    id: "academic",
    label: "Academic & language",
    value: "English-ready · Cantonese developing",
    status: "Student confirmed",
    tone: "neutral",
    detail:
      "English-medium study is manageable. Professional Cantonese would improve access to informal local networks and some client-facing roles.",
    condition: "Do not exclude English-speaking opportunities; flag language expectations explicitly.",
    source: "Student confirmation + peer-reviewed evidence",
    url: "https://eric.ed.gov/?id=EJ1231275",
    verified: "21 Jul 2026",
    review: "Each semester",
  },
  {
    id: "finance",
    label: "Finance & housing",
    value: "Paid/funded preferred · hall until May",
    status: "Needs review",
    tone: "attention",
    detail:
      "The student can accept short unpaid activities, but a long unpaid placement or a plan extending beyond university housing may be unaffordable.",
    condition: "Check pay, direct costs, housing end date and commute before ranking.",
    source: "Study in Hong Kong + student budget",
    url: "https://www.studyinhongkong.edu.hk/en/hong-kong-education/tuition-fee-and-living-expenses.php",
    verified: "18 Jul 2026",
    review: "30 days",
  },
  {
    id: "career",
    label: "Career access",
    value: "Hong Kong preferred · local network early",
    status: "In progress",
    tone: "neutral",
    detail:
      "The student wants Hong Kong experience but has limited local employer contacts and needs more evidence of user research.",
    condition: "Prioritize verified employers, mentorship and portfolio-producing opportunities.",
    source: "Goal Studio + Growth Profile",
    url: "https://doi.org/10.1002/berj.70203",
    verified: "24 Jul 2026",
    review: "After each activity",
  },
  {
    id: "social",
    label: "Culture & social support",
    value: "Peer support moderate · local contact limited",
    status: "Student confirmed",
    tone: "neutral",
    detail:
      "The student has international peer support but limited contact with local students and Hong Kong workplace norms.",
    condition: "Recommend structured cross-cultural teams and local mentoring without forcing disclosure.",
    source: "Private reflection + adaptation research",
    url: "https://pubmed.ncbi.nlm.nih.gov/41356017/",
    verified: "20 Jul 2026",
    review: "Monthly",
  },
  {
    id: "wellbeing",
    label: "Health & wellbeing",
    value: "Insurance active · 2 rest blocks protected",
    status: "Protected",
    tone: "good",
    detail:
      "Compulsory non-local student insurance is active. Tuesday and Sunday evenings are protected recovery time.",
    condition: "Never schedule over protected blocks; support details remain private by default.",
    source: "HKUST insurance + student preference",
    url: "https://sfao.hkust.edu.hk/individual.php?l=70",
    verified: "25 Jul 2026",
    review: "At status change",
  },
  {
    id: "admin",
    label: "Daily-life readiness",
    value: "HKID, banking & transport complete",
    status: "Complete",
    tone: "good",
    detail:
      "Core arrival tasks are complete. Emergency contact and insurance claim details are recorded privately.",
    condition: "Only surface an administrative task when it blocks a planned action.",
    source: "HKUST Non-local Student Guide",
    url: "https://ebookshelf.hkust.edu.hk/flippingbook/G23563/",
    verified: "12 Jul 2026",
    review: "At renewal",
  },
];

function OverviewView({ onStart }: { onStart: () => void }) {
  const [persona, setPersona] = useState("Explorer");
  const steps = [
    {
      number: "01",
      title: "Goals, Profile & memory",
      copy: "Start from goals, confirmed evidence, education records and a verified International Student Context.",
      tag: "Authorized + time-sensitive",
    },
    {
      number: "02",
      title: "Requirements & gaps",
      copy: "Work backward into requirements, dependencies, current evidence and priority gaps.",
      tag: "Dynamic Gap Map",
    },
    {
      number: "03",
      title: "Trusted resource ingestion",
      copy: "Normalize, deduplicate, version and retain provenance for approved campus and external resources.",
      tag: "Opportunity Catalog",
    },
    {
      number: "04",
      title: "Eligibility & matching",
      copy: "Explain fit using goals, gaps, evidence, workload, preference, quality and source trust.",
      tag: "Four eligibility states",
    },
    {
      number: "05",
      title: "Capacity-safe path",
      copy: "Build immediate, semester and long-term plans under deadlines, calendar limits and rest boundaries.",
      tag: "Plans A / B / C",
    },
    {
      number: "06",
      title: "Student-approved action",
      copy: "Create low-risk tasks or planning-calendar events only after explicit confirmation.",
      tag: "Action Event",
    },
    {
      number: "07",
      title: "Reflect, remember, replan",
      copy: "Separate personal growth, Key Takeaways and activity quality; update only affected path segments.",
      tag: "Continuous loop",
    },
  ];
  const personas = [
    ["Explorer", "High information gain · compare possible directions"],
    ["Career builder", "Close skill and evidence gaps for a target role"],
    ["Academic path", "Prioritize research prerequisites and supervisor fit"],
  ];
  const p0 = [
    "Standalone student web app with three demo personas",
    "12–18 month, semester and two-week path views",
    "Mock SIS, Degree Audit, Course Catalog, Timetable + Moodle read path",
    "Complete Growth Profile, International Student Context and evidence confirmation",
    "Calendar free/busy, capacity snapshot and confirmed event creation",
    "Opportunity Hub, four-state eligibility and Career Center review flow",
    "Core agent chain, persistent memory and three-track reflection",
    "Minimum university operations and anonymized quality view",
  ];

  return (
    <div className="view-stack">
      <section className="overview-hero">
        <div>
          <span className="micro-label">THE PRODUCT IN ONE SENTENCE</span>
          <h2>
            CampusPath turns a student’s ambition into a trusted, realistic
            next action.
          </h2>
          <p>
            It is not a chatbot that gives generic advice. It is an adaptive
            planning system connecting student context, goals, verified
            opportunities and real-world constraints.
          </p>
        </div>
        <button className="primary-button" type="button" onClick={onStart}>
          Enter student experience →
        </button>
      </section>

      <section className="persona-switcher">
        <div>
          <span className="micro-label">THREE REQUIRED DEMO PERSONAS</span>
          <h3>One system, different development modes.</h3>
        </div>
        <div className="persona-buttons">
          {personas.map(([name, description]) => (
            <button
              className={persona === name ? "active" : ""}
              key={name}
              onClick={() => setPersona(name)}
              type="button"
            >
              <strong>{name}</strong>
              <span>{description}</span>
            </button>
          ))}
        </div>
        <p className="persona-result">
          Current demo mode: <strong>{persona}</strong>. Modes are combinable
          goal states, not permanent labels.
        </p>
      </section>

      <section className="product-flow" aria-label="CampusPath product flow">
        {steps.map((step) => (
          <article className="flow-step" key={step.number}>
            <span className="flow-number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
            <small>{step.tag}</small>
          </article>
        ))}
      </section>

      <section className="product-boundary">
        <div>
          <span className="micro-label">WHAT THE TEAM NEEDS TO BUILD</span>
          <h3>One student product, supported by a coordinated AI system.</h3>
        </div>
        <div className="build-list">
          {p0.map((item) => (
            <span key={item}>
              <b>✓</b> {item}
            </span>
          ))}
        </div>
      </section>

      <section className="mvp-answer">
        <span>FOR THE HACKATHON MVP</span>
        <strong>
          Demonstrate three personas, but prove one complete dynamic loop:
          Profile + goal → gaps → trusted match → capacity-safe plan → confirmed
          action → three-track reflection → visible replan.
        </strong>
      </section>
    </div>
  );
}

function TodayView({
  onOpenPath,
  onConfirm,
}: {
  onOpenPath: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="view-stack">
      <section className="direction-strip" aria-label="Current direction">
        <div>
          <span className="micro-label">CURRENT DIRECTION</span>
          <h2>Product designer in climate technology</h2>
        </div>
        <div className="direction-meta">
          <span>Exploring</span>
          <small>Last reviewed 8 days ago</small>
        </div>
      </section>

      <section className="next-action">
        <div className="action-number">01</div>
        <div className="action-copy">
          <span className="micro-label">BEST NEXT ACTION</span>
          <h2>Confirm a portfolio review session</h2>
          <p>
            This removes your highest-priority gap before the internship
            deadline.
          </p>
        </div>
        <button className="primary-button" type="button" onClick={onConfirm}>
          Review & confirm
        </button>
      </section>

      <div className="dashboard-grid">
        <section className="panel path-panel">
          <div className="panel-heading">
            <span className="micro-label">YOUR PATH</span>
            <button className="text-button" type="button" onClick={onOpenPath}>
              Open full path →
            </button>
          </div>
          <div className="path-row">
            <span>18 months</span>
            <strong>Build a credible climate-tech portfolio</strong>
          </div>
          <div className="path-row">
            <span>This semester</span>
            <strong>Research methods + two portfolio case studies</strong>
          </div>
          <div className="path-row active">
            <span>Next 2 weeks</span>
            <strong>Portfolio review + two matched applications</strong>
          </div>
        </section>

        <section className="panel checks-panel">
          <div className="panel-heading">
            <span className="micro-label">REAL-WORLD CHECKS</span>
            <span className="live-mark">LIVE</span>
          </div>
          <div className="checks-list">
            {checks.map((check) => (
              <div className="check-row" key={check.label}>
                <span className={`check-dot ${check.tone}`} aria-hidden="true" />
                <div>
                  <strong>{check.label}</strong>
                  <span>{check.value}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="explanation">
        <span className="explanation-mark">↻</span>
        <div>
          <strong>Why your plan changed</strong>
          <p>
            A newly verified internship matches your goal, eligibility and
            available time. Your long-term direction remains unchanged.
          </p>
        </div>
      </section>
    </div>
  );
}

function PathView({ onReviewGoal }: { onReviewGoal: () => void }) {
  const stages = [
    {
      horizon: "18-MONTH DIRECTION",
      title: "Become internship-ready for climate-tech product roles",
      items: [
        ["done", "Research foundation"],
        ["current", "Two strong portfolio case studies"],
        ["next", "Relevant industry experience"],
      ],
    },
    {
      horizon: "SEMESTER FOCUS",
      title: "Close the evidence gap without overloading the semester",
      items: [
        ["current", "DESN 3020 · Research Methods"],
        ["next", "Complete a portfolio review"],
        ["next", "Enter one climate innovation challenge"],
      ],
    },
    {
      horizon: "NEXT TWO WEEKS",
      title: "Three actions · six hours total",
      items: [
        ["current", "Confirm review session · 15 min"],
        ["next", "Revise case study · 4 hr"],
        ["next", "Apply to two roles · 1 hr 45 min"],
      ],
    },
  ];

  return (
    <div className="view-stack">
      <section className="path-intro">
        <div>
          <span className="micro-label">MY PATH</span>
          <h2>From direction to doable steps.</h2>
          <p>
            Every recommendation explains the requirement, evidence and time
            cost.
          </p>
        </div>
        <button className="secondary-button" type="button" onClick={onReviewGoal}>
          Review my goal
        </button>
      </section>

      <section className="timeline" aria-label="Student growth path">
        {stages.map((stage, stageIndex) => (
          <article className="timeline-stage" key={stage.horizon}>
            <div className="timeline-index">0{stageIndex + 1}</div>
            <span className="micro-label">{stage.horizon}</span>
            <h3>{stage.title}</h3>
            <div className="milestone-list">
              {stage.items.map(([state, label]) => (
                <div className={`milestone ${state}`} key={label}>
                  <span aria-hidden="true" />
                  <p>{label}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="planning-grid">
        <article className="panel">
          <div className="panel-heading">
            <span className="micro-label">COURSE & DEGREE CHECK</span>
            <span className="live-mark">MOCK SIS + MOODLE</span>
          </div>
          <div className="constraint-list">
            <span><b>Current</b> DESN 3020 · Research Methods</span>
            <span><b>Recommended</b> ENTR 3100 · Climate Innovation</span>
            <span><b>Graduation</b> Elective group satisfied</span>
            <span><b>Prerequisite</b> No unmet dependency</span>
            <span><b>Schedule</b> No required-course conflict</span>
          </div>
        </article>
        <article className="panel">
          <div className="panel-heading">
            <span className="micro-label">CALENDAR & CAPACITY</span>
            <span className="live-mark">FREE/BUSY FIRST</span>
          </div>
          <div className="capacity-bar" aria-label="Six of eight available hours planned">
            <span />
          </div>
          <p className="capacity-copy">
            6 of 8 discretionary hours planned. Busy, protected and buffer
            blocks cannot be overwritten.
          </p>
          <div className="state-chips">
            <span>Busy</span><span>Free</span><span>Protected</span><span>Buffer</span>
          </div>
        </article>
      </section>

      <section className="guardrail">
        <div className="guardrail-tag">PLAN GUARDRAIL</div>
        <strong>No more than 6 hours of growth activities this week.</strong>
        <p>Coursework and two protected rest blocks remain untouched.</p>
      </section>
    </div>
  );
}

function OpportunitiesView({
  onBrowse,
  onOpportunity,
}: {
  onBrowse: () => void;
  onOpportunity: (title: string, action: string) => void;
}) {
  const [category, setCategory] = useState("All");
  const categories = ["All", "Internship", "Competition", "Research", "Course"];
  const visibleOpportunities =
    category === "All"
      ? opportunities
      : opportunities.filter((opportunity) => opportunity.category === category);

  return (
    <div className="view-stack">
      <section className="opportunity-intro">
        <div>
          <span className="micro-label">OPPORTUNITY HUB</span>
          <h2>Trusted options, with the reason attached.</h2>
          <p>
            Explore every approved opportunity, including options the AI did not
            recommend.
          </p>
        </div>
        <button className="secondary-button" type="button" onClick={onBrowse}>
          Browse full catalog
        </button>
      </section>

      <section className="eligibility-legend" aria-label="Eligibility states">
        <strong>Eligibility</strong>
        <span className="eligible">Eligible now</span>
        <span className="future">Future eligible</span>
        <span className="confirm">Needs confirmation</span>
        <span className="ineligible">Ineligible current cycle</span>
      </section>

      <div className="filter-row" aria-label="Opportunity filters">
        {categories.map((item) => (
          <button
            className={category === item ? "active" : ""}
            key={item}
            onClick={() => setCategory(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </div>

      <section className="opportunity-list" aria-label="Matched opportunities">
        {visibleOpportunities.map((opportunity) => (
          <article
            className={`opportunity-card ${
              opportunity.featured ? "featured" : ""
            }`}
            key={opportunity.title}
          >
            <div className="opportunity-title">
              <div className="opportunity-tags">
                <span>{opportunity.match}</span>
                <span>{opportunity.source}</span>
              </div>
              <h3>{opportunity.title}</h3>
              <p>
                {opportunity.company} · {opportunity.meta}
              </p>
            </div>
            <div className="reason-list">
              {opportunity.reasons.map((reason) => (
                <span key={reason}>
                  <i aria-hidden="true">✓</i>
                  {reason}
                </span>
              ))}
            </div>
            <button
              className={
                opportunity.featured
                  ? "primary-button"
                  : "secondary-button"
              }
              type="button"
              onClick={() =>
                onOpportunity(opportunity.title, opportunity.action)
              }
            >
              {opportunity.action}
            </button>
          </article>
        ))}
        {visibleOpportunities.length === 0 && (
          <div className="empty-filter">
            No course opportunity is loaded in this small demo dataset. The full
            Hub keeps approved resources visible whether or not AI recommends
            them.
          </div>
        )}
      </section>
    </div>
  );
}

function ProfileView({ onEdit }: { onEdit: () => void }) {
  const [selectedContext, setSelectedContext] = useState(
    internationalContext[0].id,
  );
  const activeContext =
    internationalContext.find((item) => item.id === selectedContext) ??
    internationalContext[0];

  return (
    <div className="view-stack">
      <section className="path-intro">
        <div>
          <span className="micro-label">INTERNATIONAL STUDENT CONTEXT</span>
          <h2>The constraints that make advice realistic.</h2>
          <p>
            A student-authorized, time-sensitive constraint package—not a fixed
            “international student” label.
          </p>
        </div>
        <button className="secondary-button" type="button" onClick={onEdit}>
          Update my context
        </button>
      </section>

      <section className="context-summary">
        <div className="context-score">
          <span className="micro-label">CONTEXT READINESS</span>
          <strong>86%</strong>
          <p>Six areas current · finance review due in 30 days</p>
        </div>
        <div className="context-principles">
          <span><b>Official evidence</b> for high-impact rules</span>
          <span><b>Timestamped</b> because conditions change</span>
          <span><b>Consent-scoped</b> and private by default</span>
        </div>
      </section>

      <section className="context-workbench">
        <div className="context-module-list" aria-label="Context categories">
          {internationalContext.map((item) => (
            <button
              className={selectedContext === item.id ? "active" : ""}
              key={item.id}
              onClick={() => setSelectedContext(item.id)}
              type="button"
            >
              <span className={`status-pip ${item.tone}`} aria-hidden="true" />
              <span>
                <b>{item.label}</b>
                <small>{item.value}</small>
              </span>
              <i>{item.status}</i>
            </button>
          ))}
        </div>
        <article className="context-detail" aria-live="polite">
          <div className="context-detail-heading">
            <div>
              <span className="micro-label">SELECTED CONTEXT</span>
              <h3>{activeContext.label}</h3>
            </div>
            <span className={`context-status ${activeContext.tone}`}>
              {activeContext.status}
            </span>
          </div>
          <strong>{activeContext.value}</strong>
          <p>{activeContext.detail}</p>
          <div className="context-rule">
            <span>HOW IT CHANGES THE PLAN</span>
            <p>{activeContext.condition}</p>
          </div>
          <dl className="context-metadata">
            <div><dt>Source</dt><dd><a href={activeContext.url} rel="noreferrer" target="_blank">{activeContext.source} ↗</a></dd></div>
            <div><dt>Verified</dt><dd>{activeContext.verified}</dd></div>
            <div><dt>Next review</dt><dd>{activeContext.review}</dd></div>
            <div><dt>Sharing</dt><dd>Student only</dd></div>
          </dl>
        </article>
      </section>

      <section className="profile-evidence-grid">
        <article className="panel">
          <div className="panel-heading">
            <span className="micro-label">GROWTH RECORD</span>
            <span className="live-mark">VERSION 7</span>
          </div>
          <div className="constraint-list">
            <span><b>Imported</b> CV · 6 experiences</span>
            <span><b>Evidence</b> 2 projects · 1 certificate</span>
            <span><b>Education</b> Current courses from Moodle</span>
            <span><b>Context</b> 7 consent-scoped categories</span>
            <span><b>Outcome</b> Portfolio review completed</span>
          </div>
        </article>
        <article className="pending-card">
          <span className="micro-label">PENDING CONFIRMATION</span>
          <h3>Add “User Research” as demonstrated evidence?</h3>
          <p>
            Proposed from the portfolio review outcome. The system cannot
            overwrite the canonical Profile without student confirmation.
          </p>
          <div>
            <button className="secondary-button" type="button" onClick={onEdit}>
              Review evidence
            </button>
          </div>
        </article>
      </section>
      <section className="explanation">
        <span className="explanation-mark">◇</span>
        <div>
          <strong>You control this information.</strong>
          <p>
            Sensitive context is used to prevent unsuitable recommendations.
            The Career Center sees neither the original context nor private
            reflections by default.
          </p>
        </div>
      </section>
    </div>
  );
}

function ReflectionsView({ onSave }: { onSave: () => void }) {
  return (
    <div className="view-stack">
      <section className="path-intro">
        <div>
          <span className="micro-label">WEEKLY REFLECTION</span>
          <h2>Help the plan learn without losing your direction.</h2>
          <p>
            A short check-in updates pace and support needs; it does not rewrite
            your goal automatically.
          </p>
        </div>
      </section>
      <section className="reflection-card">
        <div className="reflection-track">
          <span>TRACK A · PERSONAL GROWTH</span>
          <fieldset>
            <legend>What should the next step be?</legend>
            <div className="scale-row">
              {["Continue", "Advance", "Try another way", "Stop"].map(
                (label, index) => (
                  <label key={label}>
                    <input
                      defaultChecked={index === 2}
                      name="next-step"
                      type="radio"
                    />
                    <span>{label}</span>
                  </label>
                ),
              )}
            </div>
          </fieldset>
        </div>
        <label className="reflection-note">
          <span>TRACK B · MY KEY TAKEAWAYS</span>
          What knowledge or insight is worth retaining?
          <textarea
            defaultValue="I need stronger evidence of user testing, not another general design course."
            rows={3}
          />
        </label>
        <div className="reflection-track">
          <span>TRACK C · ACTIVITY QUALITY</span>
          <label className="quality-select">
            Did the activity deliver what it promised?
            <select defaultValue="matched">
              <option value="exceeded">Exceeded expectations</option>
              <option value="matched">Matched expectations</option>
              <option value="partial">Partly matched</option>
              <option value="poor">Did not match</option>
            </select>
          </label>
        </div>
        <button className="primary-button" type="button" onClick={onSave}>
          Save three-track reflection
        </button>
      </section>
    </div>
  );
}

function UniversityView({
  onReview,
}: {
  onReview: (title: string) => void;
}) {
  const modules = [
    {
      title: "Opportunity Source Health",
      metric: "7 / 8 healthy",
      copy: "One external deadline needs reconfirmation.",
    },
    {
      title: "Education Connector Health",
      metric: "4 connected",
      copy: "SIS, Degree Audit, Course Catalog and Moodle responding.",
    },
    {
      title: "Publisher Authorization",
      metric: "3 active",
      copy: "One student-club authorization expires in 12 days.",
    },
    {
      title: "Publication Review",
      metric: "2 waiting",
      copy: "Eligibility and workload fields require human review.",
    },
    {
      title: "Curated Labels",
      metric: "12 applied",
      copy: "Labels include Verified by School and Strategic Campus Priority.",
    },
    {
      title: "Anonymized Quality Trends",
      metric: "Stable",
      copy: "No private Profile, calendar or reflection text is visible here.",
    },
  ];

  return (
    <div className="view-stack">
      <section className="path-intro">
        <div>
          <span className="micro-label">MINIMUM UNIVERSITY INTERFACE</span>
          <h2>Govern resources and systems—not student choices.</h2>
          <p>
            The Career Center verifies opportunities, permissions and connector
            health while private student data remains separated.
          </p>
        </div>
      </section>
      <section className="university-grid">
        {modules.map((module) => (
          <article className="university-card" key={module.title}>
            <span>{module.title}</span>
            <strong>{module.metric}</strong>
            <p>{module.copy}</p>
            <button
              aria-label={`Open ${module.title}`}
              className="text-button"
              onClick={() => onReview(module.title)}
              type="button"
            >
              Open module →
            </button>
          </article>
        ))}
      </section>
      <section className="mvp-answer">
        <span>PUBLISHING FLOW</span>
        <strong>
          Official direct publication → scoped student-club authorization →
          submission → Career Center review → approved Opportunity Hub record.
        </strong>
      </section>
    </div>
  );
}

export default function Home() {
  const [view, setView] = useState<View>("overview");
  const [dialog, setDialog] = useState<DialogContent | null>(null);

  const openDialog = (
    eyebrow: string,
    title: string,
    body: string,
    confirmation?: string,
  ) => setDialog({ eyebrow, title, body, confirmation });

  const viewCopy: Record<View, { label: string; title: string; note: string }> = {
    overview: {
      label: "PRODUCT OVERVIEW",
      title: "What are we building?",
      note: "One clear loop from student context to a realistic next action.",
    },
    today: {
      label: "MONDAY · 27 JULY",
      title: "Good morning, Maya.",
      note: "Your plan changed because a new climate-tech internship opened.",
    },
    path: {
      label: "ADAPTIVE PLAN",
      title: "Your direction, made doable.",
      note: "Long-term intent stays visible while the next steps can change.",
    },
    opportunities: {
      label: "TRUSTED OPPORTUNITIES",
      title: "Know why each option fits.",
      note: "Every match includes its source, conditions and trade-offs.",
    },
    profile: {
      label: "MY CONTEXT",
      title: "Advice should fit real life.",
      note: "Visa, capacity, finances and wellbeing shape the plan.",
    },
    reflections: {
      label: "REFLECTION LOOP",
      title: "Adjust the plan, not the person.",
      note: "Your feedback changes pace and support while preserving your goal.",
    },
    university: {
      label: "CAREER CENTER OPERATIONS",
      title: "Trust needs human governance.",
      note: "Verify resources, review publishers and monitor system health.",
    },
  };
  const currentCopy = viewCopy[view];

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="page-shell">
        <div className="ambient ambient-one" aria-hidden="true" />
        <div className="ambient ambient-two" aria-hidden="true" />

        <aside className="sidebar" aria-label="CampusPath navigation">
          <div className="brand">
            <div className="brand-mark">CP</div>
            <div>
              <strong>CampusPath</strong>
              <span>Adaptive growth</span>
            </div>
          </div>

          <nav className="main-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <button
                className={view === item.id ? "nav-button active" : "nav-button"}
                key={item.id}
                type="button"
                aria-current={view === item.id ? "page" : undefined}
                onClick={() => setView(item.id)}
              >
                <span>{item.marker}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="privacy-badge">
            <span aria-hidden="true">◇</span>
            <div>
              <strong>Private by default</strong>
              <small>You control what is shared.</small>
            </div>
          </div>
        </aside>

        <main id="main-content" className="main-content">
          <header className="topbar">
            <div>
              <span className="micro-label">{currentCopy.label}</span>
              <h1>{currentCopy.title}</h1>
              <p>{currentCopy.note}</p>
            </div>
            <div className="profile-cluster">
              <button
                className="notification"
                type="button"
                aria-label="Notifications"
                onClick={() =>
                  openDialog(
                    "NOTIFICATIONS",
                    "One new verified opportunity",
                    "GreenFoundry added a climate product design internship that matches your direction, visa status and available time.",
                  )
                }
              >
                <span aria-hidden="true">●</span>
              </button>
              <button
                className="avatar"
                aria-label="Open Maya Adams context"
                onClick={() => setView("profile")}
                type="button"
              >
                MA
              </button>
            </div>
          </header>

          <div className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <button
                className={view === item.id ? "active" : ""}
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="view-container" aria-live="polite">
            {view === "overview" && (
              <OverviewView onStart={() => setView("today")} />
            )}
            {view === "today" && (
              <TodayView
                onOpenPath={() => setView("path")}
                onConfirm={() =>
                  openDialog(
                    "ACTION REVIEW",
                    "Confirm a portfolio review session",
                    "Estimated time: 15 minutes. This action addresses your portfolio-evidence gap and keeps all protected study and rest blocks unchanged.",
                    "Session confirmed for Thursday at 15:30.",
                  )
                }
              />
            )}
            {view === "path" && (
              <PathView
                onReviewGoal={() =>
                  openDialog(
                    "GOAL REVIEW",
                    "Climate-tech product designer",
                    "Your current direction is still supported by your interests, coursework and recent reflections. CampusPath will ask before making any major change.",
                    "Goal retained and review date updated.",
                  )
                }
              />
            )}
            {view === "opportunities" && (
              <OpportunitiesView
                onBrowse={() =>
                  openDialog(
                    "FULL CATALOG",
                    "Browse beyond AI recommendations",
                    "The complete catalog keeps approved opportunities visible even when they are not selected by the matching system. Filters include type, deadline, workload and eligibility.",
                  )
                }
                onOpportunity={(title, action) =>
                  openDialog(
                    action.toUpperCase(),
                    title,
                    "This prototype would open the verified source, eligibility evidence, workload estimate and application checklist before the student commits.",
                    action === "See evidence & apply"
                      ? "Application checklist added to your plan."
                      : undefined,
                  )
                }
              />
            )}
            {view === "profile" && (
              <ProfileView
                onEdit={() =>
                  openDialog(
                    "UPDATE CONTEXT",
                    "Review your real-world constraints",
                    "In the full product, this opens a private form for visa and work rules, finances, time, accessibility, wellbeing and support preferences.",
                    "Context review scheduled for next Monday.",
                  )
                }
              />
            )}
            {view === "reflections" && (
              <ReflectionsView
                onSave={() =>
                  openDialog(
                    "REFLECTION SAVED",
                    "Your plan will reduce next week’s load",
                    "CampusPath detected that coursework took longer than expected. It will protect your direction while moving one optional activity to the following week.",
                    "Reflection saved. Weekly capacity updated.",
                  )
                }
              />
            )}
            {view === "university" && (
              <UniversityView
                onReview={(title) =>
                  openDialog(
                    "UNIVERSITY MODULE",
                    title,
                    "This prototype exposes the required operational boundary: resource and connector governance is visible, while personal Profiles, private calendars and original reflection text remain hidden.",
                  )
                }
              />
            )}
          </div>
        </main>
      </div>

      {dialog && (
        <div
          className="dialog-backdrop"
          role="presentation"
          onMouseDown={() => setDialog(null)}
        >
          <section
            aria-labelledby="dialog-title"
            aria-modal="true"
            className="dialog-card"
            onMouseDown={(event) => event.stopPropagation()}
            role="dialog"
          >
            <button
              aria-label="Close dialog"
              className="dialog-close"
              onClick={() => setDialog(null)}
              type="button"
            >
              ×
            </button>
            <span className="micro-label">{dialog.eyebrow}</span>
            <h2 id="dialog-title">{dialog.title}</h2>
            <p>{dialog.body}</p>
            {dialog.confirmation ? (
              <button
                className="primary-button"
                onClick={() => {
                  openDialog(
                    "DONE",
                    dialog.confirmation ?? "Action completed.",
                    "The student can always review or undo plan changes from the activity history.",
                  );
                }}
                type="button"
              >
                Confirm
              </button>
            ) : (
              <button
                className="secondary-button"
                onClick={() => setDialog(null)}
                type="button"
              >
                Got it
              </button>
            )}
          </section>
        </div>
      )}
    </>
  );
}
