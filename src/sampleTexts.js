// ============================================================
//  HybridNotes AI — Sample demo texts
// ============================================================

export const SHORT_NOTE = `Team standup notes — Nov 30 2026

✅ Shipped: HybridNotes v0.9 prototype with on-device AI routing.
🔧 In progress: App Check integration & latency benchmarking.
⚠️  Blocker: reCAPTCHA Enterprise key not provisioned yet — using debug token.
📅 Next: Demo to stakeholders on Dec 3. Need polished UI by Dec 2 EOD.
👥 Action: Alice → README + LICENSE. Bob → record demo video. Carlos → deploy to Firebase Hosting.`;

export const LONG_ARTICLE = `The Dawn of Hybrid AI: Why On-Device and Cloud Must Coexist

Artificial intelligence is undergoing a profound architectural shift. For the past decade, nearly all AI inference happened in the cloud — powerful GPU clusters handling requests from billions of devices. That model has clear advantages: unlimited compute, easy updates, and no hardware constraints. But it also comes with significant trade-offs: latency, cost, privacy concerns, and the assumption of always-on connectivity.

Enter hybrid AI inference — a paradigm that routes computation intelligently between the device and the cloud, depending on factors like model size, task complexity, network availability, and latency requirements. Chrome's built-in Gemini Nano, exposed through the window.ai API and now accessible via the Firebase AI SDK, represents the first mainstream bridge between these two worlds for web developers.

Why On-Device Matters

When a model runs entirely on the user's device, several remarkable things become possible. First, latency collapses — responses that previously took 500–2000ms round-trip over the network can now complete in under 100ms locally, enabling real-time features like live grammar correction, instant summarization as you type, or zero-lag translation. Second, privacy improves dramatically: sensitive documents, personal notes, and confidential business data never leave the device. Third, the application continues to function even when network connectivity is unavailable or unreliable — a critical requirement for field workers, travelers, and users in emerging markets.

The Routing Challenge

However, on-device models are not a silver bullet. Current on-device models like Gemini Nano have token limits, context window constraints, and reduced reasoning capability compared to their cloud-hosted siblings like Gemini 2.5 Flash or Pro. Processing a 10,000-word legal document on-device is impractical — the model may hallucinate, truncate, or produce inferior results compared to cloud inference.

This creates the central engineering challenge of hybrid AI: how do you route tasks optimally? The naive approach — always use on-device for short inputs and cloud for long inputs — works surprisingly well as a heuristic, but future systems will route based on task type (factual vs. creative vs. structured), user preferences, real-time hardware telemetry (battery, thermal state, available RAM), and historical accuracy metrics.

Firebase's Hybrid Inference SDK

Firebase's AI SDK, introduced in 2026 as part of the #BuildHybridAI initiative, makes this routing largely transparent to developers. The InferenceMode.PREFER_ON_DEVICE flag tells the SDK to attempt on-device inference first, automatically falling back to the cloud if Gemini Nano is unavailable or the input exceeds local capacity. The result.response.inferenceSource field tells you post-hoc where inference actually ran, enabling telemetry, debugging, and user transparency.

This SDK represents a significant step toward a future where the distinction between local and cloud AI becomes an implementation detail rather than an architectural constraint — where developers focus on capabilities and users focus on outcomes, while the infrastructure intelligently adapts underneath.

The Road Ahead

The hybrid AI paradigm will accelerate as on-device hardware improves. Apple Silicon, Qualcomm Snapdragon, and Google Tensor chips are increasingly optimized for neural network workloads. Within three to five years, we can expect on-device models capable of handling tasks that today require cloud inference for most consumer-grade documents. But the cloud will not disappear — it will specialize in tasks requiring global knowledge, massive context windows, complex multi-step reasoning, and real-time collaboration across users.

For developers building today, the message is clear: design for hybrid from the start. Instrument your applications to measure where inference runs, expose that information to users who care about privacy and latency, and architect your routing logic to be configurable rather than hardcoded. The teams that internalize this mental model now will be best positioned to serve users as the balance between local and cloud capabilities continues to shift.`;
