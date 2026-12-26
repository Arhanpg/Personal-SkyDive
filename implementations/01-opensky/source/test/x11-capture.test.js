/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 85 | file 37 of 41
 * File: test/x11-capture.test.js
 * ZIP original bytes: 2433
 * ZIP original SHA-256: 5a72c4be12a04f7883d368bccb23c60584eb0d2e57cb03b329237e70b2d58f63
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_85.md
 * Original source body preserved unchanged below.
 */

const assert = require("node:assert/strict");
const test = require("node:test");
const { runInNewContext } = require("node:vm");
const { checkXvfb, checkPicture } = require("../scripts/x11-capture");

test("screen sample refuses a regular X11 display or an unrelated X server", () => {
  const env = {
    DISPLAY: ":104",
    XAUTHORITY: "/tmp/xvfb-run.demo/Xauthority",
    GITHUB_ACTIONS: "true",
    GITHUB_REPOSITORY: "saadkamal/opensky",
    RUNNER_ENVIRONMENT: "github-hosted",
    OPENSKY_LINUX_SOURCE: "saadkamal/opensky",
  };
  const fs = {
    readlinkSync: () => "/usr/bin/Xvfb",
    readFileSync: (file) =>
      file.startsWith("/tmp/")
        ? " 5421\n"
        : "/usr/bin/Xvfb\0:104\0-auth\0" + env.XAUTHORITY + "\0",
  };
  checkXvfb(env, fs);
  for (const change of [
    { DISPLAY: ":0" },
    { XAUTHORITY: "/home/me/.Xauthority" },
    { OPENSKY_LINUX_SOURCE: "fork" },
    { RUNNER_ENVIRONMENT: "self-hosted" },
    { GITHUB_ACTIONS: "false" },
    { XAUTHORITY: "/tmp/xvfb-run.other/Xauthority" },
  ]) {
    assert.throws(() => checkXvfb({ ...env, ...change }, fs));
  }
  assert.throws(() =>
    checkXvfb(env, { ...fs, readlinkSync: () => "/usr/bin/Xorg" }),
  );
});

test("a centered cursor cannot mask the X11 check or let a stale picture pass", async () => {
  const blue = [0, 0, 255],
    red = [255, 0, 0];
  let left = blue,
    right = red,
    data,
    stopped = 0;
  const ctx = {
    drawImage(video, x, y) {
      const onCursor = Math.abs(x - 960) < 16 && Math.abs(y - 600) < 16;
      data = onCursor ? [0, 0, 0] : x < 960 ? left : right;
    },
    getImageData: () => ({ data }),
  };
  const video = { videoWidth: 1920, videoHeight: 1200, play: async () => {} };
  const stream = { getTracks: () => [{ stop: () => stopped++ }] };
  const check = runInNewContext("(" + checkPicture.toString() + ")", {
    document: {
      body: { style: {} },
      createElement: (tag) =>
        tag === "video" ? video : { getContext: () => ctx },
    },
    navigator: { mediaDevices: { getDisplayMedia: async () => stream } },
    setTimeout: (done) => done(),
  });
  assert.deepEqual(Array.from(await check(true)), [1920, 1200]);
  await assert.rejects(check(false), /marker/);
  left = red;
  await assert.rejects(check(false), /marker/);
  right = blue;
  assert.deepEqual(Array.from(await check(false)), [1920, 1200]);
  assert.equal(stopped, 4);
  assert.equal(video.srcObject, null);
});
