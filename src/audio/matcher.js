export function matchFingerprints(fp1, fp2) {
  if (!fp1 || !fp2) return 0;
  const indexes1 = fp1.map((el) => el.index);
  const indexes2 = fp2.map((el) => el.index);

  let matches = 0;
  indexes1.forEach((index) => {
    if (indexes2.includes(index)) {
      matches++;
    }
  });

  return matches / Math.max(indexes1.length, indexes2.length);
}
