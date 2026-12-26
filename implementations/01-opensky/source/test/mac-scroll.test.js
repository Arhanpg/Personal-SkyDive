/**
 * PERSONAL SKYDIVE — SOURCE-FIRST TEST AUDIT
 * Batch 83 | file 29 of 41
 * Test file: test/mac-scroll.test.js
 * Coverage: macOS scroll direction/distance mapping; platform-gated behavior.
 * ZIP manifest SHA-256: 1ec49ff28d412f7e0eca938319e742e8519f0175d7a19acdd19b48417b8ee67d
 * Full review and execution status: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_83.md
 * Test source preserved unchanged.
 */
const { test } = require("node:test");
const assert = require("node:assert/strict");

// The real macOS function makes the event. It's read here instead of sent, so
// nothing on this Mac scrolls.
test(
  "macOS gets the distance and direction of a scroll",
  { skip: process.platform !== "darwin" },
  () => {
    const ffi = require("koffi");
    const sent = [];
    const id = require.resolve("koffi");
    const real = require.cache[id].exports;
    require.cache[id].exports = {
      ...ffi,
      load(path) {
        const lib = ffi.load(path);
        const read = lib.func(
          "int64_t CGEventGetIntegerValueField(void *, int)",
        );
        return {
          func: (signature, ...rest) =>
            /\bCGEventPost\(/.test(signature)
              ? // kCGScrollWheelEventPointDeltaAxis1
                (place, event) => sent.push(Number(read(event, 96)))
              : lib.func(signature, ...rest),
        };
      },
    };
    try {
      const driver = require("../app/native");
      for (const dy of [120, -120, 1, 600, -3000, 3000]) driver.scroll(dy);
    } finally {
      require.cache[id].exports = real;
    }
    assert.deepEqual(sent, [-120, 120, -1, -600, 3000, -3000]);
  },
);
