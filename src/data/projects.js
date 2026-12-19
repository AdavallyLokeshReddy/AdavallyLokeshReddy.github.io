/**
 * Featured project content. Statuses are deliberately conservative:
 * Lean v1 (CT workflow) is complete and live demo with auto-de-identification;
 * MRI and X-ray are future expansion.
 * Stage status values: 'implemented' | 'in-progress' | 'planned'
 */

export const flagship = {
  id: 'medical',
  title: 'Governed Medical Image Analysis & Workflow System',
  shortTitle: 'Governed Medical Image Analysis',
  category: 'Python backend · Medical imaging',
  brief:
    'Lean v1 complete: a live FastAPI + PostgreSQL CT workflow with guided UI, evidence verification, triage, human review, structured reporting, case history, and audit trail. Public demo accepts real CT, auto-removes patient-identifying header fields before storage, and uses a clearly labelled stub model.',
  tags: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'pytest', 'PyTorch'],
  status: 'Lean v1 complete · Live demo',
  scope:
    'A research prototype that connects CT model tools to case management, evidence verification, triage, human review, structured reporting, persistence, case history, and audit trail. It is the working prototype behind a paper accepted at IEEE ICCSAI 2026.',
  disclaimer:
    'Research prototype only. It is not a clinically validated medical device, is not intended to diagnose patients or replace clinicians, and makes no claims about clinical accuracy, safety, or regulatory compliance. The public demo accepts real CT and automatically removes patient-identifying DICOM header fields before storage (burned-in pixel text is not removed); it uses a clearly labelled demo stub, not a real model prediction.',
  repo: 'https://github.com/AdavallyLokeshReddy/agentic-medical-image-analysis',
  demo: 'https://agentic-medical-ai-demo.onrender.com/app/',
  demoNote:
    'Live demo (real CT accepted, identifiers auto-removed, labelled stub model). Free-tier hosting may take about a minute to wake on first load.',
  screenshot: '/medical-demo-ui.svg',
  screenshotAlt:
    'Real screenshot of the live guided CT workstation (CASE-0009, workflow complete) showing a de-identified CT series, draft report with UNVERIFIED labelled-stub observations, and evidence verification. Not a clinical system.',
  screenshotCaption:
    'Live demo screenshot: de-identified CT (CASE-0009), workflow complete, labelled stub — not a clinical system.',
  docs: null,
  overview:
    'I built the engineering around medical-imaging models, not a standalone classifier presented as a finished product. Lean v1 is complete: create a named case, upload a CT DICOM series, run governed analysis, verify evidence, propose triage, generate a structured draft report, complete human review, and reopen the full history later. Current model scope is CT, with registered tools for intracranial haemorrhage detection, lung-nodule detection, multi-organ segmentation, pancreas/tumour segmentation, and whole-body CT segmentation. MRI and X-ray are future modality-specific pipelines.',
  problem:
    'Medical-imaging workflows involve repetitive, time-sensitive steps: preparing studies, running analysis, checking outputs, recording evidence, and routing cases for review. I explored how much of that workflow can be structured in software while keeping a person in control of every decision.',
  why: 'A model output is only useful if it is verifiable, traceable and fits an existing workflow. That makes the backend engineering around the model—verification, uncertainty handling, triage, human review, persistence, and auditability—as important as the model itself.',
  users: [
    'Intended reader: a clinician or radiology team member reviewing results. This is an assumption, not a validated user study.',
    'Implemented workflow: a CT study comes in, is validated and preprocessed, is analysed by the selected tool, is verified, receives a triage proposal, and produces a structured report that a human reviews before anything is final.',
  ],
  approach:
    'Python/FastAPI backend with a guided same-origin frontend, orchestrator, case state, task graph, tool registry, and safety contract. PostgreSQL persistence uses an 8-table schema (cases, evidence, verifications, triage, reports, human reviews, communications, audit events). Analysis writes evidence, verification, triage, draft report, pending review, and audit events in one transaction; repeat analysis returns 409 and a missing real model returns 503 with no partial records. Docker/Compose and GitHub Actions CI are included; the full suite collects 189 tests with 186 passing and 3 skipped (private real-weight tests), corroborated by static count and a successful CI run on the same tree. The API exposes 17 routes over the 8-table schema. Synthetic/stub tests verify workflow plumbing, not trained-model accuracy. Model weights, datasets, case files, and some external model code stay outside the public repository.',
  decisions: [
    {
      t: 'CT first, other modalities later',
      d: 'CT is the completed Lean v1 scope. MRI and X-ray need separate preprocessing, models, verification, and evaluation, so they are roadmap pipelines rather than claimed features.',
    },
    {
      t: 'Orchestration around models, not one big model',
      d: 'Each tool has a clear contract, so stages can be tested, swapped and audited independently.',
    },
    {
      t: 'Verification and a safety contract before reporting',
      d: 'Tool outputs become evidence objects that are checked before anything reaches a report; unverified findings are labelled UNVERIFIED.',
    },
    {
      t: 'Human review, triage approval, and audit trail as first-class features',
      d: 'Triage is a workflow-urgency proposal requiring human approval, never autonomous diagnosis, and every governed step is recorded.',
    },
    {
      t: 'Safe public demo by design',
      d: 'The live demo auto-removes patient-identifying DICOM header fields before storage, caps uploads/cases, and labels its stub output, so real CT can be tried publicly without storing identifiers or making a fake accuracy claim.',
    },
  ],
  challenges: [
    'No end-to-end clinical evaluation or validation. This is an engineering/research prototype, not a diagnostic system.',
    'Real model weights and some external model code are not published, so the public demo uses a labelled stub; real-model inference is not exercised in public CI.',
    'No user accounts yet: human review is enforced by the workflow, not by verified reviewer identity.',
    'MRI and X-ray cannot reuse the CT pipeline directly; each needs its own data handling, models, verification, and evaluation.',
  ],
  milestones: [
    'Tag Lean v1 and keep the live demo stable',
    'Strengthen Python/DSA/SQL and interview readiness',
    'Build a small plain backend API project (CRUD, auth, tests, deployment)',
    'Expand to MRI, then X-ray, only as separate validated pipelines',
  ],
  modalities: [
    {
      id: 'ct',
      name: 'CT',
      full: 'Computed Tomography',
      status: 'implemented',
      note: 'Lean v1 complete and live: guided upload, governed analysis, verification, triage, report, human review, case history, and audit trail for CT.',
    },
    {
      id: 'mri',
      name: 'MRI',
      full: 'Magnetic Resonance Imaging',
      status: 'planned',
      note: 'Future expansion. Experimental MRI code exists in the repository, but MRI is not presented as a validated or completed pipeline.',
    },
    {
      id: 'xray',
      name: 'X-ray',
      full: 'Radiography',
      status: 'planned',
      note: 'Future expansion. No X-ray pipeline is claimed today.',
    },
  ],
  modalityNote:
    'Each modality has its own formats, preprocessing, models and evaluation needs, so they are developed as separate pipelines rather than one shared model.',
  stages: [
    { id: 'input', label: 'CT input & preprocessing', note: 'DICOM validation, auto-de-identification on demo, volume preprocessing', status: 'implemented' },
    { id: 'orchestrate', label: 'Backend orchestration', note: 'Case state, task graph, tool registry, safety contract', status: 'implemented' },
    { id: 'infer', label: 'CT tool & model inference', note: 'Injectable ICH tool; public demo uses labelled stub', status: 'implemented' },
    { id: 'verify', label: 'Verification, triage & safety', note: 'Evidence checks, deterministic triage proposal, human approval', status: 'implemented' },
    { id: 'results', label: 'Structured report', note: 'Draft report with verified/unverified labelling', status: 'implemented' },
    { id: 'review', label: 'Human review, history & audit', note: 'PostgreSQL persistence, case history search, audit trail', status: 'implemented' },
  ],
}

// Older projects were intentionally removed so the portfolio stays focused on current work.
export const projects = []
