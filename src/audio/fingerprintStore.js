let savedFingerprint = null;

export function saveFingerprint(fingerprint) {
  savedFingerprint = fingerprint;
  console.log("Fingerprint saved:", savedFingerprint);
}

export function getFingerprint() {
  return savedFingerprint;
}
