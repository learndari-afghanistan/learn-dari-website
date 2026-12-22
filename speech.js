/* Learn Dari — temporary browser speech for Dari vocabulary and short phrases. Native-speaker recordings are planned separately. */
(() => {
  "use strict";
  const supported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const updateUnsupportedNote = () => {
    if (supported) return;
    document.querySelectorAll(".tts-note").forEach(note => {
      note.textContent = "Browser speech is not supported here. Native-speaker recordings are planned.";
    });
  };
  if (!supported) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", updateUnsupportedNote, { once: true });
    else updateUnsupportedNote();
    return;
  }
  const selector = ".fa, .dari, .sentence-dari, .single-word-dari";
  function addButtons(root) {
    const elements = [];
    if (root.nodeType === 1 && root.matches && root.matches(selector)) elements.push(root);
    if (root.querySelectorAll) elements.push(...root.querySelectorAll(selector));
    elements.forEach(element => {
      if (element.dataset.ttsReady === "true" || element.closest("button")) return;
      const phrase = (element.textContent || "").replace(/\s+/g, " ").trim();
      if (!phrase || phrase.length > 320) return;
      element.dataset.ttsReady = "true";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tts-listen-button";
      button.textContent = "🔊 Listen";
      button.setAttribute("aria-label", "Listen to Dari pronunciation: " + phrase.slice(0, 90));
      button.addEventListener("click", () => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(phrase);
        utterance.lang = "fa-IR";
        utterance.rate = 0.88;
        utterance.pitch = 1;
        const voices = window.speechSynthesis.getVoices();
        const voice = voices.find(item => /^prs(-|$)/i.test(item.lang)) ||
                      voices.find(item => /^fa(-|$)/i.test(item.lang));
        if (voice) utterance.voice = voice;
        window.speechSynthesis.speak(utterance);
      });
      element.appendChild(button);
    });
  }
  const start = () => {
    addButtons(document);
    const observer = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node.nodeType === 1) addButtons(node);
      }));
    });
    observer.observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();