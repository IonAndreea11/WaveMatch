const constrains = {
  audio: true,
};

export async function startRecording() {
  let stream = null;

  try {
    stream = await navigator.mediaDevices.getUserMedia(constrains);
  } catch (err) {
    console.log("Eroare", err);
  }
  return stream;
}
