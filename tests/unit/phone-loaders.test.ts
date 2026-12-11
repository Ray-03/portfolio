import assert from "node:assert/strict";
import { test } from "node:test";
import { GLTFLoader } from "three-stdlib";
import { loadCharacter } from "@/components/portfolio/phone-character-loader";
import { loadEmpireBackdrop } from "@/components/portfolio/phone-empire-backdrop";

for (const [model, load] of [
  ["phone character", loadCharacter],
  ["Empire State Building backdrop", loadEmpireBackdrop],
] as const) {
  test(`${model} shares requests, retries a failure, and caches a success`, async (t) => {
    const loader = new GLTFLoader();
    const fixture = await loader.parseAsync(JSON.stringify({
      asset: { version: "2.0" },
      scene: 0,
      scenes: [{}],
    }), "");
    const failure = new Error("Model request failed");
    let shouldFail = true;
    const loadAsync = t.mock.method(loader, "loadAsync", async () => {
      if (shouldFail) throw failure;
      return fixture;
    });

    const first = load(loader);
    const concurrent = load(loader);
    assert.equal(first, concurrent);
    assert.equal(loadAsync.mock.callCount(), 1);
    await Promise.all([
      assert.rejects(first, (error) => error === failure),
      assert.rejects(concurrent, (error) => error === failure),
    ]);

    shouldFail = false;
    const retry = load(loader);
    assert.notEqual(retry, first);
    const loaded = await retry;
    const cached = load(loader);
    assert.equal(cached, retry);
    assert.equal(await cached, loaded);
    assert.equal(loadAsync.mock.callCount(), 2);
  });
}
