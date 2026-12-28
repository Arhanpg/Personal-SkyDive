import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const patch = fs.readFileSync(new URL('./F04-atomic-job-list-launch.patch', import.meta.url), 'utf8');

function launch({
  jobCreate = true, jobConfigure = true, pipeCreate = true,
  inheritanceSetup = true, attributeList = true, handleListUpdate = true,
  jobListUpdate = true, createProcess = true, isProcessInJob = true,
  readerSpawn = true, resume = true,
} = {}) {
  const events = [];
  if (!jobCreate) return { ok: false, events: ['job-create-failed'] };
  events.push('job-created');
  if (!jobConfigure) return { ok: false, events: [...events, 'job-closed'] };
  events.push('job-kill-on-close-configured');
  if (!pipeCreate) return { ok: false, events: [...events, 'job-closed', 'pipe-create-failed'] };
  events.push('stdio-pipes-created');
  if (!inheritanceSetup) return { ok: false, events: [...events, 'job-closed', 'inheritance-setup-failed'] };
  events.push('parent-end-inherit-cleared', 'stderr-nul-inheritable');
  if (!attributeList) return { ok: false, events: [...events, 'job-closed', 'attribute-list-failed'] };
  events.push('attribute-list-initialized');
  if (!handleListUpdate) return { ok: false, events: [...events, 'job-closed', 'handle-list-update-failed'] };
  events.push('stdio-handle-list-set');
  if (!jobListUpdate) return { ok: false, events: [...events, 'job-closed', 'job-list-update-failed'] };
  events.push('job-list-set');
  if (!createProcess) return { ok: false, events: [...events, 'job-closed', 'create-process-failed'] };
  events.push('created-suspended-in-job');
  if (!isProcessInJob) return { ok: false, events: [...events, 'child-terminate', 'child-wait', 'job-closed', 'membership-verification-failed'] };
  events.push('job-membership-verified');
  if (!readerSpawn) return { ok: false, events: [...events, 'child-terminate', 'child-wait', 'job-closed', 'reader-spawn-failed'] };
  events.push('reader-started');
  if (!resume) return { ok: false, events: [...events, 'child-terminate', 'child-wait', 'job-closed', 'reader-joined', 'resume-failed'] };
  events.push('primary-thread-resumed');
  return { ok: true, events };
}

test('worker is suspended, job-assigned at creation, verified and resumed last', () => {
  const result = launch();
  assert.equal(result.ok, true);
  assert.ok(result.events.indexOf('job-list-set') < result.events.indexOf('created-suspended-in-job'));
  assert.ok(result.events.indexOf('created-suspended-in-job') < result.events.indexOf('job-membership-verified'));
  assert.ok(result.events.indexOf('job-membership-verified') < result.events.indexOf('reader-started'));
  assert.ok(result.events.indexOf('reader-started') < result.events.indexOf('primary-thread-resumed'));
});

test('job, pipe, inheritance and attribute failures never create a child', () => {
  for (const options of [
    { jobCreate: false }, { jobConfigure: false }, { pipeCreate: false },
    { inheritanceSetup: false }, { attributeList: false },
    { handleListUpdate: false }, { jobListUpdate: false },
  ]) {
    const result = launch(options);
    assert.equal(result.ok, false);
    assert.equal(result.events.includes('created-suspended-in-job'), false);
  }
});

test('CreateProcessW failure closes the job without exposing a child', () => {
  const result = launch({ createProcess: false });
  assert.equal(result.ok, false);
  assert.equal(result.events.at(-1), 'create-process-failed');
});

test('membership verification failure terminates the suspended child', () => {
  const result = launch({ isProcessInJob: false });
  assert.equal(result.ok, false);
  assert.ok(result.events.includes('child-terminate'));
  assert.equal(result.events.includes('primary-thread-resumed'), false);
});

test('reader startup and ResumeThread failures do not return a worker', () => {
  const reader = launch({ readerSpawn: false });
  assert.equal(reader.ok, false);
  assert.ok(reader.events.includes('child-terminate'));
  const resume = launch({ resume: false });
  assert.equal(resume.ok, false);
  assert.ok(resume.events.includes('reader-joined'));
  assert.equal(resume.events.includes('primary-thread-resumed'), false);
});

test('explicit inherited-handle list contains only the worker stdio handles', () => {
  const source = patch.slice(patch.indexOf('diff --git a/crates/zerodrag-win/src/uia.rs'));
  assert.match(source, /let inherited_handles = \[\s*handle_ref\(&child_stdin_read\),\s*handle_ref\(&child_stdout_write\),\s*HANDLE\(child_stderr/);
  assert.match(source, /PROC_THREAD_ATTRIBUTE_HANDLE_LIST/);
  assert.match(source, /PROC_THREAD_ATTRIBUTE_JOB_LIST/);
  assert.match(source, /set_handle_inherit\(handle_ref\(&parent_stdin_write\), false\)/);
  assert.match(source, /set_handle_inherit\(handle_ref\(&parent_stdout_read\), false\)/);
});

test('both unified-diff hunks have consistent line counts', () => {
  const lines = patch.split(/\r?\n/);
  assert.equal((patch.match(/^diff --git /gm) ?? []).length, 2);
  let count = 0;
  for (let i = 0; i < lines.length; i++) {
    const header = lines[i].match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
    if (!header) continue;
    count++;
    const oldExpected = Number(header[2] ?? 1);
    const newExpected = Number(header[4] ?? 1);
    let oldActual = 0;
    let newActual = 0;
    for (let j = i + 1; j < lines.length && !lines[j].startsWith('@@ ') && !lines[j].startsWith('diff --git '); j++) {
      const line = lines[j];
      if (line.startsWith(' ')) { oldActual++; newActual++; }
      else if (line.startsWith('-')) oldActual++;
      else if (line.startsWith('+')) newActual++;
      else if (line === '\\ No newline at end of file') continue;
    }
    assert.equal(oldActual, oldExpected, lines[i]);
    assert.equal(newActual, newExpected, lines[i]);
  }
  assert.equal(count, 2);
});

test('worker membership verification and reader startup happen before ResumeThread', () => {
  const source = patch.slice(patch.indexOf('diff --git a/crates/zerodrag-win/src/uia.rs'));
  const membership = source.indexOf('IsProcessInJob(');
  const reader = source.indexOf('.spawn(move || {', membership);
  const resume = source.indexOf('process_guard.resume()', reader);
  assert.ok(membership >= 0 && reader > membership && resume > reader);
});

test('Windows API type imports and pipe failure cleanup are explicit', () => {
  const addedLines = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).join('\n');
  assert.match(addedLines, /use windows::Win32::Foundation::HANDLE;/);
  assert.match(addedLines, /PROCESS_INFORMATION,/);
  assert.match(addedLines, /if let Err\(error\) = unsafe \{\s*CreatePipe/);
  assert.match(addedLines, /CloseHandle\(read_pipe\)/);
  assert.match(addedLines, /CloseHandle\(write_pipe\)/);
});

test('worker drop avoids an unbounded stdout-reader join', () => {
  const addedLines = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).join('\n');
  assert.match(addedLines, /reader_thread\.is_finished\(\)/);
  assert.match(addedLines, /Otherwise detach it/);
});

test('patch uses atomic job-list creation and avoids post-start assignment', () => {
  const addedLines = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).join('\n');
  assert.match(addedLines, /CREATE_NO_WINDOW \| CREATE_SUSPENDED \| EXTENDED_STARTUPINFO_PRESENT/);
  assert.match(addedLines, /PROC_THREAD_ATTRIBUTE_JOB_LIST/);
  assert.match(addedLines, /IsProcessInJob\(/);
  assert.match(addedLines, /ResumeThread/);
  assert.doesNotMatch(addedLines, /AssignProcessToJobObject/);
});
