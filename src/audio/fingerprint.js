export function createFingerprint(dataArray) {
  let fingerprintList = [];
  for (let i = 0; i < dataArray.length; i++) {
    const value = dataArray[i];
    if (value > 60) {
      let index = i;
      fingerprintList.push({ index, value });
    }
  }
  let fingerprint = fingerprintList.sort((a, b) => b.value - a.value);
  let topFingerprint = fingerprint.slice(0, 5);
  console.log("Fingerprint final:", topFingerprint);
  return topFingerprint;
}
