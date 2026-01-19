export function createAudioContext(stream) {
  if (!stream) {
    console.error("No MediaStream");
    return null;
  }
  const audioContext = new AudioContext();
  const source = audioContext.createMediaStreamSource(stream);
  const analyser = audioContext.createAnalyser();

  analyser.fftSize = 2048;

  source.connect(analyser);

  return {
    audioContext,
    analyser,
  };
}
