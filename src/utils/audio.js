let audioContext = null;
let analyserNode = null;
let micStream = null;
let sourceNode = null;

export async function createAudioAnalyser() {
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('getUserMedia not supported');
    }

    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });

    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    analyserNode = audioContext.createAnalyser();
    analyserNode.fftSize = 256;
    analyserNode.smoothingTimeConstant = 0.8;

    sourceNode = audioContext.createMediaStreamSource(micStream);
    sourceNode.connect(analyserNode);

    return {
      analyserNode,
      audioContext,
      dataArray: new Uint8Array(analyserNode.frequencyBinCount),
    };
  } catch (error) {
    console.error('Error creating audio analyser:', error);
    throw error;
  }
}

export function stopAudioAnalyser() {
  if (sourceNode) {
    sourceNode.disconnect();
    sourceNode = null;
  }

  if (micStream) {
    micStream.getTracks().forEach((track) => track.stop());
    micStream = null;
  }

  if (audioContext && audioContext.state !== 'closed') {
    audioContext.close();
    audioContext = null;
  }

  analyserNode = null;
}

export function getAudioContext() {
  return audioContext;
}
