// ============================================================
//  HybridNotes AI — Main entry point
//  Renders the full application and wires up all events
// ============================================================

import './styles.css';
import { HYBRID_THRESHOLD, runInference, buildSummarizePrompt, buildActionItemsPrompt, buildRewritePrompt } from './aiService.js';
import { SHORT_NOTE, LONG_ARTICLE } from './sampleTexts.js';

// ── Render app shell ─────────────────────────────────────────
document.getElementById('app').innerHTML = `
  <header class="app-header">
    <a href="#" class="app-logo" aria-label="HybridNotes AI home">
      <div class="app-logo-icon" aria-hidden="true">N</div>
      <div class="app-logo-text">
        <span class="app-logo-title">HybridNotes AI</span>
        <span class="app-logo-sub">Firebase Hybrid Inference Demo</span>
      </div>
    </a>
    <span class="hackathon-badge">#BuildHybridAI 2026</span>
  </header>

  <main class="main-layout" role="main">
    <!-- ── LEFT COLUMN: Editor ──────────────────────── -->
    <section class="editor-panel card" aria-label="Note editor">

      <div class="editor-toolbar">
        <span class="card-title">Your Note</span>
        <div class="sample-buttons">
          <button class="btn-sample" id="btn-load-short" title="Load a short note (&le;1500 chars) — routes to on-device Gemini Nano">
            📱 Load Short Note
          </button>
          <button class="btn-sample" id="btn-load-long" title="Load a long article (&gt;1500 chars) — routes to cloud Gemini">
            ☁️ Load Long Article
          </button>
        </div>
      </div>

      <!-- Character counter -->
      <div class="char-counter-wrap" aria-live="polite" aria-atomic="true">
        <span>Characters:</span>
        <span class="char-count" id="char-count">0</span>
        <span class="threshold-marker" id="threshold-marker">≤ 1500 → On-Device</span>
      </div>

      <textarea
        id="note-editor"
        class="note-editor"
        placeholder="Paste your notes, meeting minutes, or article here…&#10;&#10;• Short texts (≤ 1500 chars) → Gemini Nano on-device (fast, private)&#10;• Long texts (> 1500 chars)  → Gemini 2.5 Flash cloud (high quality)"
        aria-label="Note input"
        spellcheck="true"
      ></textarea>

      <!-- Smart routing indicator -->
      <div class="routing-indicator" id="routing-indicator" role="status">
        <div class="routing-dot"></div>
        <span class="routing-label" id="routing-label">Waiting for input…</span>
        <span class="routing-sub" id="routing-sub"></span>
      </div>

      <!-- Action buttons -->
      <div class="action-buttons" role="group" aria-label="AI actions">
        <button class="btn-action" id="btn-summarize" disabled>
          <span class="btn-icon" aria-hidden="true">📋</span>
          <span class="btn-text">
            Summarize (3 Bullets)
            <span class="btn-desc">Distill key points into three concise bullet points</span>
          </span>
          <div class="spinner" id="spinner-summarize" aria-hidden="true"></div>
        </button>

        <button class="btn-action" id="btn-actions" disabled>
          <span class="btn-icon" aria-hidden="true">✅</span>
          <span class="btn-text">
            Extract Action Items
            <span class="btn-desc">Pull out all tasks, to-dos, and next steps</span>
          </span>
          <div class="spinner" id="spinner-actions" aria-hidden="true"></div>
        </button>

        <button class="btn-action" id="btn-rewrite" disabled>
          <span class="btn-icon" aria-hidden="true">✍️</span>
          <span class="btn-text">
            Rewrite Professionally
            <span class="btn-desc">Polished, business-ready tone for emails or reports</span>
          </span>
          <div class="spinner" id="spinner-rewrite" aria-hidden="true"></div>
        </button>
      </div>

      <div class="info-banner" role="note">
        <span>ℹ️</span>
        <span>
          Requires <strong>Chrome 127+</strong> with Gemini Nano enabled for on-device inference.
          See <a href="https://developer.chrome.com/docs/ai/built-in" target="_blank" rel="noopener">Chrome AI docs</a>
          or the <strong>README</strong> for setup flags.
          Cloud fallback works in any browser.
        </span>
      </div>
    </section>

    <!-- ── RIGHT COLUMN: Results ─────────────────────── -->
    <section class="results-panel card" aria-label="AI output">

      <!-- Live status badge -->
      <div>
        <span class="card-title">Inference Status</span>
        <div class="status-badge" id="status-badge" aria-live="polite" aria-atomic="true">
          <div class="status-row">
            <span class="status-label">Strategy</span>
            <span class="strategy-value" id="status-strategy">—</span>
          </div>
          <div class="status-row">
            <span class="status-label">Actual source</span>
            <span class="inference-pill unknown" id="status-source">—</span>
          </div>
          <div class="status-row">
            <span class="status-label">Latency</span>
            <span class="latency-value" id="status-latency">—</span>
          </div>
        </div>
      </div>

      <!-- Error display -->
      <div class="error-box" id="error-box" role="alert"></div>

      <!-- Output area -->
      <div class="output-wrap">
        <div class="output-header">
          <span class="output-action-label" id="output-action-label">Output</span>
          <button class="btn-copy" id="btn-copy" aria-label="Copy output to clipboard">Copy</button>
        </div>
        <div class="output-box" id="output-box" aria-live="polite" aria-label="AI output">
          <span class="output-placeholder">
            Your AI-generated output will appear here.
            Select an action on the left to get started.
          </span>
        </div>
      </div>
    </section>
  </main>

  <footer class="app-footer">
    <span>Built for</span>
    <strong>#BuildHybridAI 2026</strong>
    <span>·</span>
    <span>Firebase Hybrid Inference</span>
    <span>·</span>
    <a href="https://github.com/firebase/firebase-js-sdk" target="_blank" rel="noopener">Firebase JS SDK v11+</a>
    <span>·</span>
    <a href="./LICENSE" target="_blank">MIT License</a>
  </footer>
`;

// ── DOM references ────────────────────────────────────────────
const textarea        = document.getElementById('note-editor');
const charCountEl     = document.getElementById('char-count');
const thresholdMarker = document.getElementById('threshold-marker');
const routingInd      = document.getElementById('routing-indicator');
const routingLabel    = document.getElementById('routing-label');
const routingSub      = document.getElementById('routing-sub');

const btnSummarize    = document.getElementById('btn-summarize');
const btnActions      = document.getElementById('btn-actions');
const btnRewrite      = document.getElementById('btn-rewrite');
const allActionBtns   = [btnSummarize, btnActions, btnRewrite];

const spinnerSum      = document.getElementById('spinner-summarize');
const spinnerAct      = document.getElementById('spinner-actions');
const spinnerRew      = document.getElementById('spinner-rewrite');

const statusStrategy  = document.getElementById('status-strategy');
const statusSource    = document.getElementById('status-source');
const statusLatency   = document.getElementById('status-latency');

const outputBox       = document.getElementById('output-box');
const outputLabel     = document.getElementById('output-action-label');
const errorBox        = document.getElementById('error-box');
const btnCopy         = document.getElementById('btn-copy');

// ── State ─────────────────────────────────────────────────────
let isLoading = false;

// ── Helpers ───────────────────────────────────────────────────

function updateRoutingUI(text) {
  const len = text.length;
  charCountEl.textContent = len.toLocaleString();

  const isHybrid = len <= HYBRID_THRESHOLD;

  // Char count color
  charCountEl.className = 'char-count' + (len === 0 ? '' : isHybrid ? '' : ' cloud');

  // Threshold marker
  thresholdMarker.textContent = isHybrid
    ? `≤ ${HYBRID_THRESHOLD.toLocaleString()} → On-Device`
    : `> ${HYBRID_THRESHOLD.toLocaleString()} → Cloud`;
  thresholdMarker.className = 'threshold-marker ' + (isHybrid ? 'hybrid' : 'cloud');

  // Routing indicator
  if (len === 0) {
    routingInd.className = 'routing-indicator';
    routingLabel.textContent = 'Waiting for input…';
    routingSub.textContent = '';
  } else if (isHybrid) {
    routingInd.className = 'routing-indicator hybrid';
    routingLabel.textContent = '📱 On-Device (Prefer Local)';
    routingSub.textContent = `Gemini Nano · ${len.toLocaleString()} chars`;
  } else {
    routingInd.className = 'routing-indicator cloud';
    routingLabel.textContent = '☁️ Cloud Only (Long Doc)';
    routingSub.textContent = `Gemini 2.5 Flash · ${len.toLocaleString()} chars`;
  }

  // Enable / disable buttons
  const hasContent = len > 0;
  allActionBtns.forEach(btn => { btn.disabled = !hasContent || isLoading; });
}

function setLoadingState(spinner, loading) {
  isLoading = loading;
  spinner.classList.toggle('visible', loading);
  allActionBtns.forEach(btn => { btn.disabled = loading; });
  if (loading) {
    outputBox.className = 'output-box loading';
    errorBox.className  = 'error-box';
    outputBox.innerHTML = '<span class="output-placeholder">Generating…</span>';
  }
}

function updateStatusBadge({ strategy, inferenceSource, latencyMs }) {
  statusStrategy.textContent = strategy;

  const src = (inferenceSource || 'UNKNOWN').toUpperCase();
  let pillClass = 'unknown';
  let pillText  = src;

  if (src.includes('ON_DEVICE')) {
    pillClass = 'on-device';
    pillText  = '📱 ON_DEVICE';
  } else if (src.includes('IN_CLOUD') || src.includes('CLOUD')) {
    pillClass = 'in-cloud';
    pillText  = '☁️ IN_CLOUD';
  }

  statusSource.textContent  = pillText;
  statusSource.className    = `inference-pill ${pillClass}`;
  statusLatency.textContent = latencyMs != null ? `${latencyMs} ms` : '—';
}

function displayOutput(text, actionLabel) {
  outputLabel.textContent = actionLabel;
  outputBox.className = 'output-box';
  outputBox.textContent = text;
}

function displayError(message) {
  errorBox.textContent  = `⚠️ ${message}`;
  errorBox.className    = 'error-box visible';
  outputBox.className   = 'output-box';
  outputBox.innerHTML   = '<span class="output-placeholder">An error occurred — see above for details.</span>';
}

async function handleAction(promptFn, actionLabel, spinner) {
  const note = textarea.value.trim();
  if (!note || isLoading) return;

  setLoadingState(spinner, true);

  try {
    const prompt = promptFn(note);
    const result = await runInference(prompt, note);

    updateStatusBadge(result);
    displayOutput(result.text, actionLabel);
  } catch (err) {
    console.error('[HybridNotes]', err);
    displayError(err.message);
  } finally {
    setLoadingState(spinner, false);
    updateRoutingUI(textarea.value);
  }
}

// ── Event listeners ───────────────────────────────────────────

textarea.addEventListener('input', () => updateRoutingUI(textarea.value));

btnSummarize.addEventListener('click', () =>
  handleAction(buildSummarizePrompt, 'Summary (3 Bullets)', spinnerSum));

btnActions.addEventListener('click', () =>
  handleAction(buildActionItemsPrompt, 'Action Items', spinnerAct));

btnRewrite.addEventListener('click', () =>
  handleAction(buildRewritePrompt, 'Professional Rewrite', spinnerRew));

// Sample loaders
document.getElementById('btn-load-short').addEventListener('click', () => {
  textarea.value = SHORT_NOTE;
  updateRoutingUI(SHORT_NOTE);
  textarea.focus();
});

document.getElementById('btn-load-long').addEventListener('click', () => {
  textarea.value = LONG_ARTICLE;
  updateRoutingUI(LONG_ARTICLE);
  textarea.focus();
});

// Copy button
btnCopy.addEventListener('click', async () => {
  const text = outputBox.textContent;
  if (!text || outputBox.querySelector('.output-placeholder')) return;
  try {
    await navigator.clipboard.writeText(text);
    btnCopy.textContent = '✓ Copied!';
    btnCopy.classList.add('copied');
    setTimeout(() => {
      btnCopy.textContent = 'Copy';
      btnCopy.classList.remove('copied');
    }, 2000);
  } catch {
    btnCopy.textContent = 'Failed';
    setTimeout(() => { btnCopy.textContent = 'Copy'; }, 1500);
  }
});

// ── Initial state ─────────────────────────────────────────────
updateRoutingUI('');
