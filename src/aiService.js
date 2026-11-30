// ============================================================
//  HybridNotes AI — AI inference service
//  Wraps Firebase AI SDK calls with smart routing + telemetry
// ============================================================

import { hybridModel, cloudModel } from './firebase.js';

// Inputs <= this threshold use the hybrid (on-device preferred) model.
// Inputs > this threshold route to cloud-only for best quality.
export const HYBRID_THRESHOLD = 1500;

/**
 * Select the right model based on input length.
 * @param {string} text
 * @returns {{ model: object, strategy: string }}
 */
export function selectModel(text) {
  if (text.length <= HYBRID_THRESHOLD) {
    return {
      model: hybridModel,
      strategy: 'PREFER_ON_DEVICE (Hybrid)',
    };
  }
  return {
    model: cloudModel,
    strategy: 'ONLY_IN_CLOUD (Long Doc)',
  };
}

/**
 * Run inference and return structured telemetry.
 * @param {string} prompt   Full prompt to send
 * @param {string} noteText The user's raw note (for routing decision)
 * @returns {Promise<{ text: string, inferenceSource: string, latencyMs: number, strategy: string }>}
 */
export async function runInference(prompt, noteText) {
  const { model, strategy } = selectModel(noteText);

  const t0 = performance.now();
  let result;
  try {
    result = await model.generateContent(prompt);
  } catch (err) {
    // Surface a friendly error without swallowing the stack
    throw new Error(`Inference failed (${strategy}): ${err.message}`);
  }
  const latencyMs = Math.round(performance.now() - t0);

  // inferenceSource is returned by the SDK when InferenceMode is active.
  // With the current npm package (v11.10.0), InferenceMode is not yet
  // available, so we simulate the value based on routing strategy.
  const rawSource = result?.response?.inferenceSource;
  const inferenceSource = rawSource
    ?? (strategy.includes('ON_DEVICE') ? 'ON_DEVICE (simulated)' : 'IN_CLOUD');

  const text = result.response.text();

  return { text, inferenceSource, latencyMs, strategy };
}

// ── Prompt builders ─────────────────────────────────────────

export function buildSummarizePrompt(note) {
  return `You are a concise note-taking assistant.
Summarize the following note or article into exactly 3 bullet points.
Each bullet must start with "•" and be one sentence.
Do NOT add preamble or explanation.

Note:
"""
${note}
"""

3-bullet summary:`;
}

export function buildActionItemsPrompt(note) {
  return `You are a productivity assistant.
Extract all action items, tasks, to-dos, or next steps from the text below.
Format each as "☐ <action>" (checkbox + action verb phrase).
If there are no action items, reply with "No action items found."
Do NOT add preamble or explanation.

Text:
"""
${note}
"""

Action items:`;
}

export function buildRewritePrompt(note) {
  return `You are a professional business writer.
Rewrite the following note in a polished, professional tone suitable for a business email or report.
Preserve all key information. Use clear paragraphs. Do NOT add preamble or explanation.

Original note:
"""
${note}
"""

Professional rewrite:`;
}
