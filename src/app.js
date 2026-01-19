import { initControls, initMatch } from "./ui/controls.js";
import { startRecording } from "./audio/recorder.js";
import { createAudioContext } from "./audio/audioContext.js";
import { startAnalyzing } from "./audio/analyser.js";
import { getFingerprint } from "./audio/fingerprintStore.js";
import { initOrb } from "./visual/orb.js";

let mode = "save";
const orb = initOrb(document.getElementById("orb-root"));

async function onRecordClick() {
  mode = "save";

  const resultElement = document.getElementById("result");
  resultElement.classList.add("hidden");
  resultElement.textContent = "";

  const stream = await startRecording();
  console.log("stream: ", stream);

  const audio = createAudioContext(stream);
  console.log("Audio: ", audio);

  startAnalyzing(audio.analyser, mode, orb);
}

async function onMatchClick() {
  const fingerprint = getFingerprint();
  if (!fingerprint) {
    console.log("No fingerprint saved");
    return;
  }
  mode = "match";
  const stream = await startRecording();
  console.log("stream", stream);

  const audio = createAudioContext(stream);
  console.log("Audio: ", audio);

  startAnalyzing(audio.analyser, mode, orb);
}

initControls(onRecordClick);
initMatch(onMatchClick);
