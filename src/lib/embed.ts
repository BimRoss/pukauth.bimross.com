"use client";

// Client-side MFCC extraction from a recorded audio buffer.
// Window the signal into frames, compute MFCC per frame via meyda, then
// average across frames to a single fixed-length embedding.

import Meyda from "meyda";

const FRAME_SIZE = 512;
const HOP = 256;
const N_MFCC = 13;

export type Embedding = number[]; // length = N_MFCC

export async function embedFromBlob(blob: Blob): Promise<Embedding> {
  const arrayBuffer = await blob.arrayBuffer();
  const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  const decoded = await audioCtx.decodeAudioData(arrayBuffer.slice(0));
  await audioCtx.close();

  // Mono mix
  const channelData = decoded.numberOfChannels === 1
    ? decoded.getChannelData(0)
    : mixToMono(decoded);

  // Trim leading/trailing silence by amplitude threshold
  const trimmed = trimSilence(channelData);

  Meyda.bufferSize = FRAME_SIZE;
  Meyda.sampleRate = decoded.sampleRate;
  Meyda.numberOfMFCCCoefficients = N_MFCC;

  const frames: number[][] = [];
  for (let off = 0; off + FRAME_SIZE <= trimmed.length; off += HOP) {
    const frame = trimmed.subarray(off, off + FRAME_SIZE);
    const result = Meyda.extract("mfcc", frame);
    const mfcc = Array.isArray(result)
      ? (result as number[])
      : ((result as { mfcc?: number[] } | null)?.mfcc ?? null);
    if (mfcc && mfcc.length === N_MFCC) frames.push(mfcc);
  }

  if (frames.length === 0) {
    throw new Error("no audio frames extracted — recording too short or silent");
  }

  // Average across frames
  const avg = new Array(N_MFCC).fill(0);
  for (const f of frames) {
    for (let i = 0; i < N_MFCC; i++) avg[i] += f[i];
  }
  return avg.map((x) => x / frames.length);
}

function mixToMono(buf: AudioBuffer): Float32Array {
  const len = buf.length;
  const out = new Float32Array(len);
  for (let ch = 0; ch < buf.numberOfChannels; ch++) {
    const data = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) out[i] += data[i];
  }
  for (let i = 0; i < len; i++) out[i] /= buf.numberOfChannels;
  return out;
}

function trimSilence(data: Float32Array, threshold = 0.01): Float32Array {
  let start = 0;
  let end = data.length;
  while (start < data.length && Math.abs(data[start]) < threshold) start++;
  while (end > start && Math.abs(data[end - 1]) < threshold) end--;
  return data.subarray(start, end);
}
