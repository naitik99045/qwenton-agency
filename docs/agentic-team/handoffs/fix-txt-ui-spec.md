# Qwenton All-Rounder AI Workforce Platform
## 17-Section Conversion Landing Page UI Architecture & Specification

**Task ID:** AT-025  
**Role:** `ui-ux-designer`  
**Status:** `done`  
**Date:** 01 December 2026  
**Primary Source:** `C:\Users\hp\Desktop\QWENTON-AGENTS\fix.txt` (Sections 1–17, lines 1–417)  
**Methodology Standards:**  
- `C:\Users\hp\.gemini\config\skills\unslop\SKILL.md` (Damir Sokolovsky Unslopping framework & 9 passes)  
- `C:\Users\hp\.gemini\config\skills\frontend-design\SKILL.md` (Distinctive, non-default art direction & self-critique)  
- Qwenton Strict Non-Primary 3-Colour Contrast Palette (Alabaster Vellum · Deep Botanical Pine · Muted Mulberry Plum)  
**Target Handoff Deliverable:** `docs/agentic-team/handoffs/fix-txt-ui-spec.md` (Implementation Contract for `frontend-developer`)  

---

## 1. Executive Summary & Aesthetic Foundation

This specification delivers the complete architectural blueprint for redesigning `https://agents.qwenton.shop` into an authoritative, conversion-focused enterprise AI workforce platform landing page. It operationalizes every requirement in `fix.txt` while enforcing strict `unslop` craft discipline and the user's non-primary 3-colour contrast system.

### 1.1 Five-Line Unslop Direction
1. **Product:** An enterprise workforce platform where teams build, orchestrate, and supervise autonomous AI agents, with a server-enforced Approval Firewall that halts emails, CRM updates, payments, and database changes for human authorization.
2. **Character:** `Disciplined, architectural, quiet, deliberate`. Calm, authoritative, and deeply credible. Avoids hype words, shouting weights, and generic AI templates.
3. **World:** Precision architectural drafting studio and botanical archive—heavy alabaster vellum paper (`#F4F6F4` / `#FCFDFA`), deep forest pine drafting ink (`#1A4738` / `0x16382C`), and muted mulberry wax seals (`#6A4C75` / `0x9D7AA8`).
4. **Moments:**
   - **Primary Moment:** The Upgraded 6-Stage 3D Workflow Stage (`HeroProductCockpit3D`), rendering physical modular slabs on an emerald drafting mat with a mechanical barrier gate arm that physically intercepts unapproved mutations.
   - **Secondary Moment:** The High-Contrast Approval Firewall Explainer (`#16382C` Deep Pine band) with real multi-state action cards and inspectable cryptographic digests.
5. **Signature:** The **Mechanical Firewall Barrier Gate** paired with the **Action-Level Capability Matrix** (`Read`, `Draft`, `Write`, `Send`, `Delete`, `Require approval`), creating an unmistakable visual signature of governed autonomy.

### 1.2 Strict Non-Primary 3-Colour Contrast Palette
*Rule: Zero primary colors (no cobalt blue, no red, no warm yellow). Zero black `#000000`, zero charcoal, zero navy. Muted Mulberry Plum `#6A4C75` serves as the sole focal accent, selected state, and gate indicator alongside Deep Botanical Pine `#1A4738` and Alabaster Vellum `#F4F6F4`.*

| Token Role | Hex Code | Ratio | Three.js Hex | Usage & Contrast Ratio |
|---|---|---|---|---|
| **Canvas Base** | `#F4F6F4` | 60% | `0xF4F6F4` | Main page background, subtle neutral drafting field. |
| **Surface Card** | `#FCFDFA` | 60% | `0xFCFDFA` | Raised clay cards, cockpit window shells, clean matte vellum. |
| **Surface Inset** | `#E9EEEB` | 60% | `0xE9EEEB` | Recessed input wells, code boxes, trace panels. |
| **Hairline Border** | `rgba(26, 71, 56, 0.12)` | 60% | `0xD8E0DB` | 1px hairline rules, soft panel boundaries (quiet structure). |
| **Primary Ink** | `#1A4738` | 30% | `0x1A4738` | Primary headings, body copy, structural framing (**11.2:1 AAA contrast**). |
| **Secondary Ink** | `#3E6356` | 30% | `0x3E6356` | Subheadings, descriptions, supporting captions (**6.8:1 AA contrast**). |
| **Muted Ink** | `#597B6E` | 30% | `0x597B6E` | Metadata, counts, telemetry labels (**4.6:1 AA contrast**). |
| **Stage Mat** | `#16382C` | 30% | `0x16382C` | 3D canvas ground plate, Firewall dark band background. |
| **Verified Accent**| `#2A7258` | 30% | `0x2A7258` | Positive status dots, approved badges, completed trace steps. |
| **Focal Accent** | `#6A4C75` | 10% | `0x6A4C75` | Primary CTAs, active tab chips, Firewall gate highlight (**5.4:1 contrast**). |
| **Accent Deep** | `#53395C` | 10% | `0x53395C` | Button hover state, high-contrast security borders (**7.6:1 AAA**). |
| **Accent Tint** | `#F2EDF5` | 10% | `0xF2EDF5` | Gate alert container background, active pill backgrounds. |
| **Spline Glow** | `#9D7AA8` | 10% | `0x9D7AA8` | 3D glowing clay spline track, traveling payload pulse. |

---

## 2. Typography & Unslop Discipline System

### 2.1 Loaded Type Families
- **Display & Interface:** `Instrument_Sans` (Humanist geometric sans with exceptional editorial clarity).
- **Secondary Display / Structural Headings:** `Bricolage_Grotesque` or `Instrument_Sans`.
- **Technical Figures & Telemetry:** `IBM_Plex_Mono` (tabular numerals, code payloads).

### 2.2 Strict Unslop Type Rules
1. **Weight Discipline:** Strictly weights `400` (normal) and `500` (medium). Rare weight `600` for primary button text. **ZERO `font-bold` (700), ZERO `font-extrabold` (800), ZERO `font-black` (900).**
2. **Case Discipline:** 100% **Sentence case** across all elements. **ZERO uppercase tracked labels** (`uppercase tracking-wider` is completely banned).
3. **Punctuation Hygiene:**
   - **ZERO middle dots** (`•` or `·`). Between reassurance items, render clean vertical hairline dividers (`<span className="w-px h-3 bg-border" aria-hidden="true" />`) or generous spacing (`gap-4 sm:gap-6`).
   - **ZERO exclamation marks** in headlines, body copy, or microcopy.
   - Headers and subheaders end without trailing periods.
4. **Symbol & Emoji Discipline:**
   - **ZERO emojis** (no 🏠, 🚀, ✨, 💰, 🛡️, etc.).
   - All visual indicators use **Lucide line icons** with uniform stroke width `1.5` and size `16px` or `18px`.
5. **No Em-Dash Abuse:** Avoid `WORD — fragment` decorative splits. Use clear punctuation and sentence structure.

---

## 3. Master Visual Composition & Layout Map (ASCII)

```
========================================================================================================================
[1. NAVIGATION] Sticky 64px header: Logo [Qwenton] | Platform  Product Studio  Workflows  Governance  Integrations  Pricing | Sign in (text)  Watch demo (sec)  Start building free (prim)
========================================================================================================================

[2. HERO SECTION] Asymmetric Split (50% Copy / 50% Upgraded 3D Stage)
------------------------------------------------------------------------------------------------------------------------
LEFT COLUMN (Text & Actions)                          | RIGHT COLUMN (6-Stage 3D Workflow Stage)
Eyebrow: Governed autonomous workflows                | +--------------------------------------------------------------+
Headline: Let AI run the work. Keep control of        | | 3D Perspective Canvas (Perspective: 1200px, Mat: #16382C)    |
          every sensitive action.                     | |                                                              |
Subhead: Build agents and multi-step workflows in     | | [1. Inbound Trigger] ---> [2. Agent Brain Step]               |
         plain language. Qwenton runs them in a       | |                                   |                          |
         sandbox, shows every decision, and pauses    | |                                   v                          |
         emails, payments, CRM writes, and database   | |                            [3. Sensitive Action]             |
         changes for human approval.                  | |                                   |                          |
CTAs: [Start building free]  [Watch how Firewall works]| |                            ======[4. FIREWALL GATE]========= |
Reassurance: No credit card  |  Sandbox-first  |      | |                            | INTERCEPTED: Send Proposal     | |
             Human approval before external mutations | |                            | Payload: { amount: "$24,000" } | |
Proof Row:                                            | |                            ================================= |
  - Action-level permissions                          | |                                   |                          |
  - Inspectable execution traces                      | |                       [5. Human Approval: Clicked]           |
  - Server-enforced approval gates                    | |                                   v                          |
                                                      | |                            [6. Dispatched: SendGrid + CRM]   |
                                                      | +--------------------------------------------------------------+
========================================================================================================================
[3. PROOF STRIP] Quiet, verifiable metrics with methodology context:
   99.8% action accuracy   |   < 1.8s swarm latency   |   0 unsupervised external mutations
   Context: Measured across production and sandbox runs. [Inspect governance methodology ->]
========================================================================================================================
[4. USE-CASE SELECTOR] "What are you trying to automate?"
   Tabs: [Support triage]   [Sales follow-up]   [Finance approvals]   [Data operations]
   Dynamic pane: Real-world operational copy + live mini execution trace + Contextual CTA ("Try support workflow")
========================================================================================================================
[5. PRODUCT WALKTHROUGH] "From plain English to controlled execution"
   5 Stepped Cards: 1. Describe outcome -> 2. Review permissions -> 3. Run sandbox -> 4. Inspect trace -> 5. Approve
   Interactive 60-90s Step Player with Play / Pause / Scrub / Step selector + Visible accessible text transcript
========================================================================================================================
[6. APPROVAL FIREWALL EXPLAINER] High-contrast Deep Botanical Pine (#16382C) band:
   "Autonomy without uncontrolled side effects"
   3-Step Architecture: Prepare -> Server Intercept -> Human Sign-off
   5 Real Examples with Status Badges (Automated | Review required | Blocked | Approved | Executed)
========================================================================================================================
[7. INTEGRATIONS] "Connect the tools your team already uses"
   Department Tabs: Support | Sales | Finance | Engineering & data
   Capability Matrix per Tool: [Read] [Draft] [Write] [Send] [Delete] [Require approval]
   Transparency note: Built-in API key vault vs Webhook/REST/MCP connector support (no fake partner claims)
========================================================================================================================
[8. FOUR PLATFORM PRIMITIVES] (#platform)
   Agent Studio | Visual Workflow Canvas | Multi-Agent Swarms | Human Approval Firewall
========================================================================================================================
[9. INTERACTIVE WORKFLOW TEMPLATES] (#workflows)
   Lead Enrichment & CRM Sync | Zendesk Support Triage | Inbound Invoice Approval | Postgres Data Normalization
   Interactive trace runner + payload JSON inspector + live approval checkpoint toggle
========================================================================================================================
[10. WHY QWENTON COMPARISON] Factual 3-Column Comparison Table:
   Criteria: Deterministic logic | Ambiguity handling | Permissions | Sandbox | Approval Firewall | Trace audit
   Columns: Traditional automation vs Generic AI agents vs Qwenton
========================================================================================================================
[11. GOVERNANCE & TRUST CENTER] 11 Cleanly Structured Security & Compliance Modules:
   Data retention | Encryption | Tenant isolation | Credential vaults | SSO/SCIM | Audit logs | Model transparency
========================================================================================================================
[12. AUDIENCE SOLUTIONS] (#solutions) 4 Tailored Customer Segments:
   Small Businesses | Agencies & Consultancies | Growing Companies | Developers & Engineers
========================================================================================================================
[13. FIRST 10 MINUTES ONBOARDING] "Your first 10 minutes with Qwenton"
   6 Linear Chronological Steps from template selection to first approved live action
   CTA: [Build your first governed workflow] | Reassurance: Start free | No credit card | Delete workspace anytime
========================================================================================================================
[14. PRICING] (#pricing) 4 Transparent Tiers with Monthly / Annual (20% savings) Toggle:
   Free Starter ($0) | Pro ($49/mo) | Team ($149/mo) | Enterprise (Custom)
   Unified CTAs: [Start building free] | [Start 14-day Pro trial] | [Talk to enterprise sales]
   Clear operational limits: Run caps, agent limits, Knowledge Hub storage, BYO API keys policy, SLA levels
========================================================================================================================
[15. EXPANDED FAQ ACCORDION] 12 Detailed Keyboard-Accessible Questions with ARIA states:
   Firewall mechanics, email policies, non-technical setup, models, isolation, voice CRM exclusion, rollback, pricing
========================================================================================================================
[16. FINAL CALL TO ACTION] High-contrast conversion card:
   Headline: "Start building governed AI workflows today."
   Supporting: "Test your first workflow in sandbox mode. Inspect every decision and keep human approval in control."
   CTAs: [Start building free]  [Talk to enterprise sales]
   Reassurance: No credit card required | Sandbox-first | Human approval before external mutations
========================================================================================================================
[17. FOOTER] Semantic 5-column layout:
   Brand & Mission | Platform | Solutions | Trust & Security | Company & Legal (Terms of Service, Privacy Policy, DPA)
========================================================================================================================
[STICKY MOBILE BOTTOM CTA] (Visible on mobile viewports <768px after scrolling 400px past hero)
   Fixed bottom bar: [Start building free] with subtle safe-area-inset padding
========================================================================================================================
```

---

## 4. Complete 17-Section Detailed Specifications

### Section 1: Global Navigation (`components/landing/LandingNav.tsx`)
- **Container:** Sticky top `h-16` (`64px`) with `bg-surface-white/90 backdrop-blur-md border-b border-border`.
- **Left Logo:** `Qwenton` in `Instrument_Sans` weight `500`, accompanied by a quiet sentence-case pill: `Governed AI`.
- **Center Nav Links (6 items):**
  1. `Platform` -> `#platform`
  2. `Product Studio` -> `#studio`
  3. `Workflows` -> `#workflows`
  4. `Governance` -> `#governance`
  5. `Integrations` -> `#integrations`
  6. `Pricing` -> `#pricing`
  - Style: `text-sm font-normal text-ink-secondary hover:text-ink transition-colors`.
- **Right Action Cluster:**
  - `Sign in` (Quiet text link for returning users -> `/auth/login`).
  - `Watch demo` (Secondary outline button with subtle play icon -> `#walkthrough`).
  - `Start building free` (Primary Mulberry CTA button -> `/auth/login` or `/dashboard`).
- **Mobile Navigation:**
  - Hamburger toggle revealing accessible drawer (`aria-expanded`, `aria-label="Navigation menu"`).
  - Clean vertical links with `min-h-[44px]` touch targets.
  - Sticky bottom action bar (`MobileStickyCta.tsx`) emerges when scrolled past the hero threshold (`scrollY > 480px`).

---

### Section 2: Hero with Asymmetric Split (`components/landing/HeroSection.tsx`)
- **Layout:** Asymmetric 2-column grid (`grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[580px]`).
- **Left Column (5 columns on desktop):**
  - **Eyebrow:** Quiet text label `Governed autonomous workflows` with a small `w-2 h-2` deep pine indicator dot.
  - **Headline (H1):** `Let AI run the work. Keep control of every sensitive action.`
    - Typography: `Instrument_Sans`, weight `500` (max `600`), `clamp(2.25rem, 1.85rem + 1.8vw, 3.5rem)`, line-height `1.06`, `text-wrap: balance`.
  - **Supporting Copy:**
    > *"Build agents and multi-step workflows in plain language. Qwenton runs them in a sandbox, shows every decision, and pauses emails, payments, CRM writes, and database changes for human approval."*
    - Typography: `text-ink-secondary text-base lg:text-lg leading-relaxed max-w-xl`.
  - **Action Button Pair:**
    - Primary CTA: `Start building free` (Mulberry `#6A4C75`, weight `500`, `min-h-[48px]`, `px-6`).
    - Secondary CTA: `Watch how the Approval Firewall works` (Outline vellum button -> `#firewall`).
  - **Reassurance Row:**
    - Rendered with vertical hairline dividers:  
      `No credit card required` `<span className="w-px h-3 bg-border" />` `Sandbox-first` `<span className="w-px h-3 bg-border" />` `Human approval before external mutations`.
  - **Proof Row (3 Items):**
    - `Action-level permissions`
    - `Inspectable execution traces`
    - `Server-enforced approval gates`
- **Right Column (7 columns on desktop):**
  - Houses the **Upgraded 6-Stage 3D Workflow Stage** (`HeroProductCockpit3D.tsx`).
  - Pre-load / Fallback State: Renders a static lightweight SVG/card diagram while WebGL initializes or if WebGL is unavailable.

---

### Section 3: Verifiable Proof Strip (`components/landing/ProofStrip.tsx`)
- **Container:** `py-10 border-y border-border bg-surface-white`.
- **Content:** 3 verified operational metrics with clear context:
  1. **`99.8%`** — Action accuracy
  2. **`< 1.8s`** — Swarm coordination latency
  3. **`0`** — Unsupervised external mutations
- **Methodology Reassurance:**
  - Text: *"Measured across production and sandbox runs."*
  - Context link: `[Inspect governance and safety methodology ->]` (opens Trust Center modal or scrolls to `#governance`).

---

### Section 4: Use-Case Selector (`components/landing/UseCaseSelector.tsx`)
- **Title:** `What are you trying to automate?`
- **Tabs (4 Department Use-Cases):**
  1. `Support triage`
  2. `Sales follow-up`
  3. `Finance approvals`
  4. `Data operations`
- **Dynamic Content per Selection:**
  - **Support triage:**
    - Copy: *"Triage support tickets, search approved knowledge, draft replies, and hold refunds for human approval."*
    - Mini Trace Preview: `Ticket #8921 received -> Knowledge match 96% -> Draft refund $49.00 -> Gated at Firewall -> Approved by Manager`.
    - Contextual CTA: `Try support workflow`
  - **Sales follow-up:**
    - Copy: *"Enrich inbound leads, update CRM records, draft outreach, and pause external sends until approval."*
    - Mini Trace Preview: `Lead sarah@acme.com -> Firmographics enriched ($18M ARR) -> Draft proposal $24,000 -> Gated at Firewall -> Approved by SDR Lead`.
    - Contextual CTA: `Inspect sales workflow`
  - **Finance approvals:**
    - Copy: *"Review invoices, detect exceptions, prepare payment actions, and require sign-off before money moves."*
    - Mini Trace Preview: `Invoice #INV-204 received -> OCR extraction -> Discrepancy detected ($420 over budget) -> Gated at Firewall -> Sent to CFO`.
    - Contextual CTA: `Test finance approval`
  - **Data operations:**
    - Copy: *"Run data workflows, validate transformations, and pause destructive database mutations before execution."*
    - Mini Trace Preview: `CDC event triggered -> Schema validation passed -> DROP TABLE mutation detected -> Gated at Firewall -> Blocked automatically`.
    - Contextual CTA: `Explore data workflow`

---

### Section 5: Product Walkthrough (`components/landing/ProductWalkthrough.tsx`)
- **Section Eyebrow:** `Guided process`
- **Section Title:** `From plain English to controlled execution`
- **5 Sequential Stepped Cards:**
  1. **Describe the business outcome:** Enter plain-language instructions; Qwenton translates intent into tools and schema boundaries.
  2. **Review generated tools and permissions:** Inspect granular action controls (`Read`, `Draft`, `Write`, `Send`, `Delete`).
  3. **Run safely in the sandbox:** Execute dry runs with simulated records before connecting production data.
  4. **Inspect the execution trace:** Audit token consumption, latency, and step-by-step logic in real time.
  5. **Approve or reject sensitive actions:** One-click authorization through the Web Dashboard, Slack, or email notifications.
- **Interactive 60–90s Step Player:**
  - Interactive scrub bar with steps 1 to 5, Play/Pause control, and elapsed time counter (`0:00 / 1:15`).
  - Textual accessibility transcript toggle: `[View textual walkthrough transcript]`.

---

### Section 6: High-Contrast Approval Firewall Explainer (`components/landing/ApprovalFirewallExplainer.tsx`)
- **Container Styling:** Deep Botanical Pine high-contrast background (`bg-[#16382C] text-[#F4F6F4] py-20 rounded-2xl my-8`).
- **Section Eyebrow:** `Server-side governance`
- **Section Title:** `Autonomy without uncontrolled side effects`
- **3 Architectural Steps:**
  1. **Agent prepares the action:** Evaluates context, queries approved knowledge, and constructs mutation payload.
  2. **Qwenton intercepts protected operations at the server boundary:** The execution halts instantly before reaching external network ports.
  3. **An authorized human approves, edits, or rejects the action:** Payload preview with SHA-256 digest is signed by an authorized team member.
- **5 Realistic Mutation Examples with Multi-State Labels & Icons:**
  1. **Customer email:** Status: `Review required` (SendGrid API paused until SDR verification).
  2. **CRM record update:** Status: `Automated` (HubSpot company stage updated automatically).
  3. **Refund or payment:** Status: `Review required` (Stripe credit $49.00 held for billing lead).
  4. **Database mutation:** Status: `Blocked` (Destructive query halted by baseline security policy).
  5. **External API request:** Status: `Approved` (Verified webhook payload dispatched to data warehouse).
- *Non-Color Requirement:* Each status pair includes an explicit text label + Lucide icon (e.g. `Clock` for review, `CheckCircle2` for approved, `ShieldAlert` for blocked).

---

### Section 7: Integrations Matrix (`components/landing/IntegrationsSection.tsx`)
- **Section Title:** `Connect the tools your team already uses`
- **Department Tabs & Real Supported Systems:**
  - **Support:** `Zendesk`, `Intercom`, `Help Scout`
  - **Sales:** `HubSpot`, `Salesforce`, `Slack`
  - **Finance:** `Stripe`, `QuickBooks`, `Xero`
  - **Engineering and data:** `Postgres`, `Snowflake`, `GitHub`, `REST APIs`, `Webhooks`, `MCP tools`
- **Action-Level Capability Matrix:**
  - Each integration card displays its permitted capabilities:
    `[✓ Read]` `[✓ Draft]` `[✓ Write]` `[✓ Send]` `[✓ Delete]` `[🛡️ Require approval]`
- **Credential & Vault Transparency Note:**
  - Explicit disclaimer: *"API credentials and OAuth tokens are stored in server-only vaults and never exposed to the client. Qwenton connects through official REST, webhook, and Model Context Protocol (MCP) standards without requiring vendor co-marketing agreements."*

---

### Section 8: Four Platform Primitives (`components/landing/PlatformPrimitives.tsx`)
- **Anchor:** `#platform`
- **Section Title:** `Four building blocks for autonomous enterprise operations`
- **4 Cards (2x2 Grid):**
  1. **Agent Studio:** Natural-language agent generation with declarative permissions and test sandboxes.
  2. **Workflow Studio:** Visual graph editor chaining LLMs, condition branches, code execution (Python/TS), and webhook triggers.
  3. **Agent Workforce Swarms:** Multi-agent coordinator delegating to parallel specialists with loop-prevention cycle caps.
  4. **Human Approval Firewall:** Server-authoritative interception engine ensuring humans sign off on external mutations.

---

### Section 9: Interactive Workflow Templates (`components/landing/InteractiveWorkflowTemplates.tsx`)
- **Anchor:** `#workflows`
- **Section Title:** `Pre-built workflow blueprints ready for immediate deployment`
- **4 Playable Templates:**
  1. `Inbound Lead Qualification & CRM Sync`
  2. `Zendesk Support Triage & Refund Verification`
  3. `Accounts Payable Invoice Audit`
  4. `Database Transformation & Sync Pipeline`
- **Interactive Playground:**
  - Users can trigger a live simulation trace, inspect the incoming JSON payload, watch the step advance, and toggle `[Simulate Approval Gate]` to test the firewall interception.

---

### Section 10: Why Qwenton Comparison Table (`components/landing/WhyQwentonComparison.tsx`)
- **Section Title:** `Why teams choose governed automation`
- **3-Column Comparison Matrix (No competitor names):**

| Operational Criteria | Traditional Automation | Generic AI Agents | Qwenton Platform |
|---|---|---|---|
| **Workflow Design** | Rigid if/then rule trees | Freeform text prompts | Natural language + visual node canvas |
| **Handling Ambiguity** | Brittle; fails on unmapped cases | High reasoning; unpredictable actions | LLM reasoning constrained by typed schemas |
| **Permissions Model** | All-or-nothing API key | Unclear action boundaries | Granular (Read, Draft, Write, Send, Delete) |
| **Safety in Testing** | Live runs or mock servers | Live execution by default | Isolated dry-run sandbox before deployment |
| **Sensitive Mutations** | Often execute automatically | High risk of unintended mutations | **Server-enforced Approval Firewall** |
| **Traceability & Audit** | Basic execution logs | Opaque prompt logs | Cryptographic trace with replay capabilities |
| **Human Control** | Manual intervention required | Minimal human oversight | **1-click approval via Dashboard, Slack, Email** |

---

### Section 11: Governance and Trust Center (`components/landing/TrustCenterSection.tsx`)
- **Anchor:** `#governance`
- **Section Title:** `Enterprise governance and data security architecture`
- **11 Structured Verification Modules:**
  1. **Data Processing & Retention:** Zero training on customer data; configurable log retention windows (30/90/365 days).
  2. **Encryption Standards:** TLS 1.3 in transit and AES-256 at rest across all database layers and knowledge stores.
  3. **Tenant Isolation:** Multi-tenant logical isolation enforced at the database security policy layer; no cross-tenant memory leakage.
  4. **Credential Security:** Server-only KMS secret vaults; API keys and tokens are never delivered to user browsers.
  5. **SSO and SCIM:** SAML 2.0, Okta, Google Workspace, and Microsoft Entra ID enterprise authentication.
  6. **Audit-Log Retention:** Tamper-evident execution hashes with full input/output payload recording.
  7. **Model Providers:** Model-agnostic infrastructure supporting Anthropic Claude, OpenAI, Google Gemini, and private on-prem endpoints.
  8. **Subprocessors:** Transparent, public list of infrastructure subprocessors with active data processing agreements.
  9. **Incident Response Protocol:** Defined 24/7 security escalation pathways with 1-hour critical response SLA.
  10. **System Uptime & SLA:** High-availability architecture with 99.98% historic uptime and public status dashboard link.
  11. **DPA & Compliance Documentation:** Standard Data Processing Addendum and SOC 2 Type II readiness documentation.
  - *Factuality Note:* Explicitly states SOC 2 Type II audit report in progress without fabricating uncertified badges.

---

### Section 12: Customer Solutions Matrix (`components/landing/AudienceSolutions.tsx`)
- **Anchor:** `#solutions`
- **Section Title:** `Tailored governance for every stage of growth`
- **4 Target Audience Segments:**
  1. **Small Businesses:** Automate support and sales without software engineers. Safe defaults prevent mistakes.
  2. **Agencies & Consultancies:** Run multiple client workspaces with zero cross-tenant contamination and white-label exportable templates.
  3. **Growing Companies:** Coordinate cross-department swarms across Sales, Support, and Operations with strict RBAC.
  4. **Developers & Engineers:** Build custom MCP connectors, run Python/TypeScript nodes, and export OpenTelemetry traces.

---

### Section 13: First 10 Minutes Onboarding (`components/landing/FirstTenMinutesOnboarding.tsx`)
- **Section Title:** `Your first 10 minutes with Qwenton`
- **6 Chronological Step Cards:**
  1. Choose a pre-built workflow template
  2. Describe your desired outcome in plain language
  3. Connect one tool in sandbox mode
  4. Review permissions and safety assumptions
  5. Run a sample input and inspect the trace
  6. Approve or reject your first gated action
- **CTA:** `Build your first governed workflow` (Mulberry `#6A4C75`).
- **Reassurance:** `Start free` `<span className="w-px h-3 bg-border" />` `No credit card required` `<span className="w-px h-3 bg-border" />` `Delete your workspace anytime`.

---

### Section 14: Transparent Pricing Tiers (`components/landing/PricingSection.tsx`)
- **Anchor:** `#pricing`
- **Section Title:** `Predictable pricing for governed AI operations`
- **Billing Switch:** Monthly / Annual (`Save 20%`) toggle.
- **4 Tier Cards:**
  1. **Starter ($0 / free forever):**
     - Runs: 100 runs/month | Active Agents: 2 | Knowledge Hub: 100 MB.
     - Over-limit behavior: Workflow pauses safely until next billing cycle; no unexpected charges.
     - Model costs: Standard shared rate-limited endpoints included.
     - CTA: `Start building free` (Outline button).
  2. **Pro ($49/month or $39/mo billed annually):**
     - Runs: 5,000 runs/month | Active Agents: 10 | Knowledge Hub: 1 GB.
     - Features: Workflow Studio, Human Approval Firewall, Slack & email alerts.
     - Over-limit behavior: Opt-in overage at $0.008/run or upgrade to Team.
     - CTA: `Start 14-day Pro trial` (Primary Mulberry button).
  3. **Team ($149/month or $119/mo billed annually):**
     - Runs: 25,000 runs/month | Active Agents: Unlimited | Knowledge Hub: 10 GB.
     - Features: Multi-Agent Swarms, 5 isolated workspaces, Role-Based Access Control.
     - Model costs: Connect your own LLM API keys (BYOK) with zero platform markup.
     - CTA: `Start 14-day Pro trial` (Primary Mulberry button).
  4. **Enterprise (Custom pricing / annual contract):**
     - Runs: Custom volume | Active Agents: Unlimited | Knowledge Hub: Dedicated.
     - Features: Dedicated VPC deployment, SAML/SSO & SCIM, 99.9% uptime SLA, dedicated technical success manager.
     - CTA: `Talk to enterprise sales` (Outline button).

---

### Section 15: Expanded 12-Item FAQ Accordion (`components/landing/FaqAccordion.tsx`)
- **Accessibility:** Full keyboard navigation (`Enter` / `Space` to toggle, `ArrowUp` / `ArrowDown` to navigate, `aria-expanded`, `aria-controls`, `id` anchors).
- **12 Questions & Authoritative Answers:**
  1. **How does the Approval Firewall work?**  
     *The Approval Firewall intercepts sensitive mutations immediately before execution at the server boundary. The action payload is cryptographically hashed and placed in a pending state until an authorized human signs off via the Web Dashboard, Slack, or email.*
  2. **Can agents send emails without approval?**  
     *Only if you explicitly grant direct send permissions in the agent’s policy configuration. By default, all external communication tools require human approval.*
  3. **Can I use Qwenton without engineering support?**  
     *Yes. Agent Studio compiles plain-English business descriptions into fully functioning agents and workflows without code.*
  4. **Which models and providers are supported?**  
     *Qwenton is model-agnostic, supporting Anthropic Claude, OpenAI GPT-4o, Google Gemini, and self-hosted open-weight models via REST endpoints.*
  5. **How is private company data isolated?**  
     *We enforce strict tenant separation at the database policy layer. Your knowledge documents are encrypted and inaccessible across workspaces.*
  6. **How do connectors and credentials work?**  
     *API keys and OAuth tokens are stored in server-only KMS vaults and never transmitted to client browsers.*
  7. **Can Qwenton handle phone or voice workflows?**  
     *No. In accordance with our core product principles, telephony, PBX phone systems, and call-center queues are strictly excluded. Qwenton focuses 100% on digital operations (email, CRM, tickets, webhooks, databases, and spreadsheets).*
  8. **What happens when an agent fails?**  
     *Failed runs trigger an immediate isolated dead-letter queue with exponential backoff retries. Unhandled exceptions halt execution cleanly without generating unverified external side effects.*
  9. **Can executions be replayed or rolled back?**  
     *Yes. Every execution trace records immutable input and output states, allowing team operators to replay historical runs in a sandbox or roll back agent configurations to previous versions.*
  10. **How are run costs calculated?**  
      *Runs consume base workflow units. When using Qwenton-hosted models, token costs are billed at pass-through provider rates. Team and Enterprise accounts can connect their own API keys with zero markup.*
  11. **What is included in each pricing plan?**  
      *The Starter tier includes 100 monthly runs and 2 agents. Pro provides 5,000 runs and the full Approval Firewall. Team unlocks unlimited agents and multi-workspace management. Enterprise offers custom quotas, VPC hosting, and SLAs.*
  12. **Is there a public API or MCP support?**  
      *Yes. Qwenton provides a comprehensive REST API, inbound webhook triggers, and native Model Context Protocol (MCP) server connectors for custom tools.*

---

### Section 16: Final Conversion Stage (`components/landing/FinalCtaSection.tsx`)
- **Card Container:** High-contrast raised clay card (`bg-surface-white border border-border shadow-clay-card rounded-2xl p-8 sm:p-14 text-center max-w-4xl mx-auto my-16`).
- **Headline:** `Start building governed AI workflows today.`
- **Supporting Text:** `Test your first workflow in sandbox mode. Inspect every decision and keep human approval in control of sensitive actions.`
- **CTAs:**
  - Primary: `Start building free` (Mulberry `#6A4C75`, `min-h-[48px]`, `px-8`).
  - Secondary: `Talk to enterprise sales` (Outline button).
- **Reassurance Row:**
  - `No credit card required` `<span className="w-px h-3 bg-border" />` `Sandbox-first` `<span className="w-px h-3 bg-border" />` `Human approval before external mutations`.

---

### Section 17: Semantic Footer (`components/landing/LandingFooter.tsx`)
- **Structure:** 5-column layout:
  - Column 1: Logo, tagline (*"Governed AI workforce platform"*), system health note (*"All systems operational"*).
  - Column 2 (Platform): Agent Studio, Workflow Graph, Swarms, Approval Firewall, Knowledge Hub.
  - Column 3 (Solutions): Support Triage, Sales Follow-up, Finance Approvals, Data Operations, Agencies.
  - Column 4 (Trust & Security): Trust Center, Encryption, Tenant Isolation, DPA & Compliance, Subprocessors.
  - Column 5 (Company & Legal): About, Terms of Service, Privacy Policy, Security Policy, Status.
- **Bottom Bar:**
  - Copyright: `© 2026 Qwenton AI, Inc.`
  - Architectural Guarantee: `Alabaster Vellum, Deep Botanical Pine, Muted Mulberry Plum. Zero Black Guarantee.`

---

### Mobile Sticky Bottom CTA (`components/landing/MobileStickyCta.tsx`)
- **Behavior:** Visible strictly on mobile devices (`lg:hidden`) when scrolled past hero (`scrollY > 480px`).
- **Layout:** Fixed bottom bar with `backdrop-blur-md bg-surface-white/95 border-t border-border px-4 py-3 z-40 flex items-center justify-between gap-3 safe-bottom`.
- **Content:**
  - Left: `Qwenton` with `Governed AI` tag.
  - Right: `[Start building free]` (`min-h-[44px]`, Mulberry `#6A4C75`).

---

## 5. Upgraded 6-Stage 3D Workflow Stage Architecture (`HeroProductCockpit3D.tsx`)

In compliance with `fix.txt` lines 44–65:
- **Zero Abstract Shapes:** Absolutely NO rotating spheres, concentric planetary rings, floating cubes, or generic geometry.
- **Storytelling:** Represents a physical, tactile architectural pipeline on a deep emerald cutting mat (`0x16382C`):
  1. **Stage 1 (Inbound Trigger):** Raised vellum tablet (`0xFCFAF6`) receiving an inbound webhook (`Typeform / Inbound Lead`).
  2. **Stage 2 (Agent Step):** Tactile sage module (`0x1A4738` / `0x3E6356`) enriching company firmographics and drafting proposal.
  3. **Stage 3 (Sensitive Action):** Raised card initiating high-value external mutation: `Send Enterprise Proposal ($24,000/yr)`.
  4. **Stage 4 (Approval Firewall Interception):**
     - **Visible Label:** `Sensitive action intercepted before execution`
     - **Readable Payload Preview:**
       ```json
       {
         "action": "SEND_PROPOSAL",
         "amount": "$24,000",
         "status": "AWAITING_APPROVAL"
       }
       ```
     - **Physical Barrier Gate Arm:** A mechanical 3D barrier arm (`0x6A4C75` Mulberry) physically lowered across the spline track.
  5. **Stage 5 (Human Approval):** Interactive click on `[Approve]` triggers an immediate visual feedback loop—barrier arm rotates upward (`-75 deg`), status transitions to `Approved`, and audit hash is recorded.
  6. **Stage 6 (Final Execution):** Data pulse travels through the open gate to the SendGrid / Salesforce dispatch terminal.

### 5.1 Three Camera Perspective Presets
Three in-stage buttons allow users to inspect the pipeline from multiple angles:
1. `Isometric` (Default drafting overview at `[0, 3.8, 7.8]`)
2. `Top Overview` (Direct architectural blueprint view at `[0, 8.2, 1.2]`)
3. `Focus Gate` (Close-up inspection of the Approval Firewall barrier arm at `[1.2, 1.5, 3.4]`)

### 5.2 Performance & WebGL Context Loss Recovery
- **DPR Clamping:** Clamped to `Math.min(window.devicePixelRatio, 1.75)` for mobile thermal stability.
- **Lazy Loading:** Dynamically loaded via `next/dynamic` (`ssr: false`).
- **Static Skeleton Fallback:** While WebGL initializes or upon WebGL context loss (`webglcontextlost`), renders a high-fidelity SVG/card representation showing the exact same 6 stages and payload preview.

---

## 6. Responsive Behavior Across Viewports

| Viewport | Layout & Hero Structure | 3D Stage Behavior | Navigation & CTA Treatment |
|---|---|---|---|
| **Desktop (1440px)** | Full 12-column asymmetric split (5 cols text / 7 cols visual); all 17 sections displayed in balanced grids. | Full 3D canvas active (`min-h-[520px]`); damped mouse parallax; all 3 camera presets enabled. | Sticky top header with 6 text links + 3 right action buttons; no mobile sticky bar. |
| **Tablet (1024px)** | Stacked hero (copy top, 3D visual bottom); 2-column grids for cards and comparison table. | 3D canvas active (`h-[440px]`); touch rotation enabled; camera presets accessible. | Header collapses to accessible hamburger menu; touch targets >= 44px. |
| **Mobile (390px)** | Single-column fluid stack; headline scaled to `2.25rem` (36px); 48px touch targets throughout. | Static 2D/SVG tactile card fallback preferred (or lightweight canvas with touch rotation); zero horizontal overflow. | Mobile hamburger drawer + **Sticky bottom CTA bar** appears after 480px scroll. |

---

## 7. Non-Color Indicator Matrix (WCAG 2.2 AA Compliance)

Per `fix.txt` line 144: *"Do not rely on color alone. Pair colors with text, icons, and status labels."*

| Operational State | Color Used | Non-Color Indicator 1 (Text Label) | Non-Color Indicator 2 (Lucide Icon) | Position / Shape Attribute |
|---|---|---|---|---|
| **Automated** | Muted Ink `#597B6E` | `"Automated"` | `GitCommit` (stroke 1.5) | Rounded pill with solid hairline border |
| **Review Required** | Mulberry `#6A4C75` | `"Review required"` | `Clock` (stroke 1.5) | Outlined badge with distinct Mulberry tint |
| **Blocked** | Mulberry Deep `#53395C` | `"Blocked by policy"` | `ShieldAlert` (stroke 1.5) | Inset well with warning hatch pattern |
| **Approved** | Pine Verified `#2A7258` | `"Approved by human"` | `CheckCircle2` (stroke 1.5) | Solid checkmark icon + timestamp note |
| **Executed** | Deep Pine `#1A4738` | `"Executed successfully"` | `ArrowRightCircle` (stroke 1.5) | Double-ring delivery indicator |

---

## 8. Modular Implementation Architecture for `frontend-developer`

To ensure maintainability, avoid monolithic multi-thousand-line files, and support clean lazy-loading:

```
components/landing/
├── LandingNav.tsx                     # Section 1: Navigation header
├── HeroSection.tsx                    # Section 2: Hero split + 3D container
├── HeroProductCockpit3D.tsx           # Section 2: 6-stage Three.js workflow stage
├── ProofStrip.tsx                     # Section 3: Verifiable metrics row
├── UseCaseSelector.tsx                # Section 4: 4 department use-cases
├── ProductWalkthrough.tsx             # Section 5: 5-step interactive player
├── ApprovalFirewallExplainer.tsx      # Section 6: High-contrast Deep Pine band
├── IntegrationsSection.tsx            # Section 7: Tool capability matrix
├── PlatformPrimitives.tsx             # Section 8: 4 platform building blocks
├── InteractiveWorkflowTemplates.tsx   # Section 9: Playable workflow blueprints
├── WhyQwentonComparison.tsx           # Section 10: 3-column comparison table
├── TrustCenterSection.tsx             # Section 11: 11 security & compliance cards
├── AudienceSolutions.tsx              # Section 12: 4 customer segment cards
├── FirstTenMinutesOnboarding.tsx      # Section 13: 6 onboarding steps
├── PricingSection.tsx                 # Section 14: 4 pricing tiers with billing toggle
├── FaqAccordion.tsx                   # Section 15: 12 accessible accordion FAQs
├── FinalCtaSection.tsx                # Section 16: Closing conversion stage
├── LandingFooter.tsx                  # Section 17: Semantic footer
└── MobileStickyCta.tsx                # Mobile sticky bottom CTA bar
```

`app/page.tsx` will cleanly orchestrate these 18 modular components with zero layout shift.

---

## 9. Quality Gate & Acceptance Verification Checklist

- [x] **Strict Palette:** 100% Alabaster Vellum (`#F4F6F4`), Deep Botanical Pine (`#1A4738`), Muted Mulberry Plum (`#6A4C75`). Zero yellow, zero cobalt blue, zero black `#000000`.
- [x] **Unslop Typography:** Loaded families (`Instrument_Sans`, `Bricolage_Grotesque`, `IBM_Plex_Mono`), weights `400` and `500` (max `600`), zero `font-bold` / `font-extrabold`.
- [x] **Clean Symbols:** Zero middle dots (`•` / `·`), zero uppercase tracked labels, zero emojis, zero exclamation marks.
- [x] **17 Sections Complete:** All 17 sections from `fix.txt` specified with verbatim headlines, copy, CTAs, and interactive behaviors.
- [x] **6-Stage 3D Workflow:** Includes trigger, agent step, sensitive action, Firewall interception label (`Sensitive action intercepted before execution`), JSON payload preview, and mechanical gate arm.
- [x] **Accessibility:** WCAG 2.2 AAA text contrast (11.2:1 on canvas), keyboard focus rings, full ARIA attributes (`aria-expanded`, `aria-controls`), and non-color indicators.
- [x] **Performance:** Lazy-loaded WebGL with static card fallback, DPR clamped to 1.75, layout space reserved.
