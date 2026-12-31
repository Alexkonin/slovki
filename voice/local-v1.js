// Runs entirely on the device. The model loads on the first request for Cori.
import * as ort from "./ort.wasm.min.mjs";
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = new URL("./", self.location.href).href;
let session;
self.onmessage = async ({ data }) => {
  try {
    session ??= ort.InferenceSession.create(
      new URL("./cori-v1.onnx", self.location.href).href,
      { executionProviders: ["wasm"] },
    );
    const engine = await session;
    const values = [1, 0];
    for (const token of atob(data)) values.push(token.charCodeAt(0), 0);
    values.push(2);
    const ids = BigInt64Array.from(values, BigInt);
    const result = await engine.run({
      input: new ort.Tensor("int64", ids, [1, ids.length]),
      input_lengths: new ort.Tensor(
        "int64",
        BigInt64Array.of(BigInt(ids.length)),
        [1],
      ),
      scales: new ort.Tensor("float32", Float32Array.of(0.5, 1.04, 0.333), [3]),
    });
    const pcm = result[engine.outputNames[0]].data;
    let peak = 0;
    for (const x of pcm) peak = Math.max(peak, Math.abs(x));
    if (!Number.isFinite(peak) || peak < 0.0001) throw Error("No sound");
    for (let i = 0; i < pcm.length; i++) pcm[i] *= 0.91 / peak;
    self.postMessage(pcm, [pcm.buffer]);
  } catch (err) {
    self.postMessage(String(err));
  }
};
