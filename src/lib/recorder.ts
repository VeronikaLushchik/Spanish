import { useEffect, useRef, useState } from "react";
import { stopSpeaking } from "./speech.ts";

export const MAX_SECONDS = 60;

export type RecorderError = "denied" | "unsupported" | "empty";

// iPhone записує audio/mp4, Chrome і Android зазвичай webm.
const TYPES = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"];

export function useRecorder(onDone: (audio: Blob) => void) {
  const [status, setStatus] = useState<"idle" | "asking" | "recording">("idle");
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState<RecorderError | null>(null);

  const recorder = useRef<MediaRecorder | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const keep = useRef(false);
  const mounted = useRef(true);
  const done = useRef(onDone);
  done.current = onDone;

  const release = (stream: MediaStream) => {
    // Доки мікрофон зайнятий, iPhone відтворює звук тихо, тому відпускаємо одразу.
    stream.getTracks().forEach((t) => t.stop());
    window.clearInterval(timer.current);
  };

  const finish = (save: boolean) => {
    keep.current = save;
    if (recorder.current?.state === "recording") recorder.current.stop();
  };

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      finish(false);
    };
  }, []);

  const start = async () => {
    setError(null);
    stopSpeaking();
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError("unsupported");
      return;
    }
    setStatus("asking");
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (e) {
      if (!mounted.current) return;
      setStatus("idle");
      setError(e instanceof DOMException && e.name === "NotFoundError" ? "unsupported" : "denied");
      return;
    }
    if (!mounted.current) return release(stream);

    const mimeType = TYPES.find((t) => MediaRecorder.isTypeSupported(t));
    const rec = new MediaRecorder(stream, { ...(mimeType && { mimeType }), audioBitsPerSecond: 48_000 });
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.onstop = () => {
      release(stream);
      if (!mounted.current) return;
      setStatus("idle");
      if (!keep.current) return;
      const blob = new Blob(chunks, { type: rec.mimeType || mimeType || "audio/mp4" });
      if (blob.size < 1000) setError("empty");
      else done.current(blob);
    };
    recorder.current = rec;
    rec.start();

    const began = Date.now();
    setSeconds(0);
    setStatus("recording");
    timer.current = window.setInterval(() => {
      const s = Math.floor((Date.now() - began) / 1000);
      setSeconds(s);
      if (s >= MAX_SECONDS) finish(true);
    }, 250);
  };

  return { status, seconds, error, start, send: () => finish(true), cancel: () => finish(false) };
}
