// SPDX-License-Identifier: GPL-3.0-or-later
// Standalone text-to-IPA service. Source for ephone is included alongside this file.
import createEphone, { en_all, zlx } from "./ephone.js";

const engines = new Map();
self.onmessage = async ({ data: { lang, text } }) => {
  try {
    if (!engines.has(lang)) {
      engines.set(lang, createEphone(lang === "ru" ? [en_all, zlx] : en_all));
    }
    const engine = await engines.get(lang);
    engine.setVoice(lang === "ru" ? "ru" : "en-GB-x-rp");
    self.postMessage({ ipa: engine.textToIpa(text) });
  } catch {
    engines.delete(lang);
    self.postMessage({ error: true });
  }
};
