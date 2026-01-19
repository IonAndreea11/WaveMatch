import { createFingerprint } from "./fingerprint.js";
import { getFingerprint, saveFingerprint } from "./fingerprintStore.js";
import { matchFingerprints } from "./matcher.js";

export function startAnalyzing(analyser, mode, orb) {
  let fingerprintBuffer = [];
  let indexCounts = {};
  let isAnalyzing = true;

  if (!analyser) {
    console.error("No analyzer provided");
    return;
  }

  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);

  let smoothEnergy = 0;
  const SMOOTHING = 0.25;

  function update() {
    if (!isAnalyzing) return;
    let sum = 0;
    analyser.getByteFrequencyData(dataArray);
    for (let i = 0; i < dataArray.length; i++) {
      sum += dataArray[i];
    }

    const avg = sum / dataArray.length;
    const targetEnergy = avg / 255;

    const AMPLIFY = 5;
    const amplifiedEnergy = Math.min(1, targetEnergy * AMPLIFY);

    smoothEnergy += (amplifiedEnergy - smoothEnergy) * SMOOTHING;

    orb?.setEnergy?.(smoothEnergy);

    const fingerprint = createFingerprint(dataArray);
    const max = Math.max(...dataArray);

    if (fingerprint.length > 0) {
      fingerprintBuffer.push(fingerprint);
      if (fingerprintBuffer.length === 280) {
        for (let i = 0; i < fingerprintBuffer.length; i++) {
          const fingerprintFrame = fingerprintBuffer[i];
          for (let j = 0; j < fingerprintFrame.length; j++) {
            const element = fingerprintFrame[j];
            const freqIndex = element.index;

            if (!indexCounts[freqIndex]) {
              indexCounts[freqIndex] = 1;
            } else {
              indexCounts[freqIndex]++;
            }
          }
        }
        const valuesList = Object.entries(indexCounts).map(
          ([index, value]) => ({
            index: Number(index),
            value: value,
          }),
        );

        let sortValues = valuesList.sort((a, b) => b.value - a.value);
        let topValues = sortValues.slice(0, 5);
        console.log("Stable fingerprint:", topValues);
        isAnalyzing = false;
        if (mode === "save") {
          saveFingerprint(topValues);
          console.log("Fingerprint saved");
        }

        if (mode === "match") {
          let savedFingerprint = getFingerprint();
          const score = matchFingerprints(savedFingerprint, topValues);
          let resultElement = document.getElementById("result");

          resultElement.classList.remove("hidden");

          const threshold = 0.35;

          const isMatch = score >= threshold;
          resultElement.textContent = isMatch
            ? "Same sound"
            : "Different sound";
          resultElement.classList.toggle("succes", isMatch);
          resultElement.classList.toggle("error", !isMatch);

          console.log("Match score", score);
        }
        return;
      }
    }

    requestAnimationFrame(update);
  }

  update();
}
