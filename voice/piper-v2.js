// One ONNX runtime for both voices. The main thread serializes inference.
import * as ort from "./ort.wasm.min.mjs";
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = new URL("./", self.location.href).href;
const models = new Map();

self.onmessage = async ({ data: { lang, ipa, encoded, rate } }) => {
  try {
    if (!models.has(lang)) {
      const file = lang === "ru" ? "natasha-v1.onnx" : "cori-v1.onnx";
      const [session, config] = await Promise.all([
        ort.InferenceSession.create(new URL(file, self.location.href).href, {
          executionProviders: ["wasm"],
        }),
        fetch("./" + lang + ".json").then((r) => r.json()),
      ]);
      models.set(lang, { session, config });
    }
    const { session, config } = models.get(lang);
    const tokens = encoded
      ? Array.from(atob(encoded), (t) => t.charCodeAt(0))
      : Array.from(ipa.normalize("NFD")).flatMap(
          (ch) => config.phoneme_id_map[ch] ?? [],
        );
    if (!tokens.length || tokens.length > 1200) throw Error();
    const ids = BigInt64Array.from(
      [1, 0, ...tokens.flatMap((t) => [t, 0]), 2],
      BigInt,
    );
    const { noise_scale, length_scale, noise_w } = config.inference;
    const result = await session.run({
      input: new ort.Tensor("int64", ids, [1, ids.length]),
      input_lengths: new ort.Tensor(
        "int64",
        BigInt64Array.of(BigInt(ids.length)),
        [1],
      ),
      scales: new ort.Tensor(
        "float32",
        Float32Array.of(noise_scale, length_scale / rate, noise_w),
        [3],
      ),
    });
    const pcm = result[session.outputNames[0]].data;
    let peak = 0;
    for (const value of pcm) peak = Math.max(peak, Math.abs(value));
    if (!Number.isFinite(peak) || peak < 0.0001) throw Error();
    for (let i = 0; i < pcm.length; i++) pcm[i] *= 0.91 / peak;
    self.postMessage({ pcm }, [pcm.buffer]);
  } catch {
    self.postMessage({ error: true });
  }
};
