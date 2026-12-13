import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { launchBrowser } from './browser.mjs';
import { paths, startFixture } from './fixtures.mjs';
import { exceptionWindowMs, findings, imageWindowMs, observe } from './observe.mjs';
import { classifyPair, generate, sameFinding } from './regression.mjs';

const output = new URL('./test-results/', import.meta.url);
await mkdir(output, { recursive: true });
const reportFile = new URL('results.json', output);
const checksum = bytes => createHash('sha256').update(bytes).digest('hex');
const elapsed = start => Math.round(performance.now() - start);
const started = performance.now();
const report = {
  startedAt: new Date().toISOString(),
  environment: { node: process.version, platform: process.platform, architecture: process.arch },
  configuration: { exceptionWindowMs, imageWindowMs, attemptsPerVariant: 3, automaticRetries: 0 },
  detection: [], reproduction: [], cleanControls: [], tests: [], negativeChecks: [],
};
const servers = [];
let browser;

async function fixture(name) {
  const server = await startFixture(name);
  servers.push(server);
  return server.origin;
}

async function inspect(origin, path) {
  const start = performance.now();
  const observation = await observe(browser, origin, path);
  return { observation, findings: findings(observation), durationMs: elapsed(start) };
}

async function execute(test, variant, origin, attempt) {
  const timestamp = new Date().toISOString();
  const start = performance.now();
  const sourceChecksum = checksum(await readFile(test.url));
  let result;
  try {
    result = await test.module.run(browser, origin);
  } catch (error) {
    result = { outcome: 'inconclusive', reason: error.message, evidence: null };
  }
  const sourceChecksumAfter = checksum(await readFile(test.url));
  const testId = test.id;
  return {
    defectId: test.record.id, category: test.record.category, testId, sourceChecksum, sourceChecksumAfter,
    variant, attempt, browserVersion: browser.version, timestamp, expectedAssertion: test.module.spec.expectedAssertion,
    outcome: result.outcome, failureReason: result.reason, intendedFailureMatch: result.outcome === 'intended-assertion-failure',
    durationMs: elapsed(start), evidenceReference: `${testId}/${variant}/${attempt}`, evidence: result.evidence,
  };
}

try {
  browser = await launchBrowser();
  report.environment.browser = browser.version;
  const defective = await fixture('defective');
  const corrected = await fixture('corrected');
  const clean = await fixture('clean');
  const unexpected = await fixture('unexpected');
  const pending = await fixture('pending');
  const closed = await startFixture('closed');
  await closed.close();

  const generated = [];
  for (const path of paths) report.detection.push(await inspect(defective, path));
  const observations = report.detection.flatMap(entry => entry.findings);
  for (const [index, candidate] of observations.entries()) {
    const record = { ...candidate, id: `D${index + 1}` };
    const repeated = await inspect(defective, record.path);
    const reproduced = repeated.findings.some(finding => sameFinding(record, finding));
    report.reproduction.push({ record, reproduced, ...repeated });
    if (!reproduced) continue;
    const id = `T${index + 1}`;
    const source = generate(record);
    const url = new URL(`${id}.generated.mjs`, output);
    await writeFile(url, source);
    const module = await import(url.href);
    const test = { id, record, url, module, source, runs: [] };
    generated.push(test);
    report.tests.push({ id, record, source, sourceChecksum: checksum(source), runs: test.runs });
  }

  for (const [index, test] of generated.entries()) {
    for (const [variant, origin] of [['defective', defective], ['corrected', corrected]]) {
      for (let attempt = 1; attempt <= 3; attempt++) test.runs.push(await execute(test, variant, origin, attempt));
    }
    const finalClassification = classifyPair(test.runs.slice(0, 3), test.runs.slice(3));
    report.tests[index].finalClassification = finalClassification;
    for (const run of test.runs) run.finalClassification = finalClassification;

    const unavailable = await execute(test, 'corrected-unavailable', closed.origin, 1);
    unavailable.finalClassification = classifyPair(test.runs.slice(0, 3), [unavailable]);
    report.negativeChecks.push(unavailable);

    if (test.record.category === 'link') {
      const missingAnchor = await execute(test, 'unexpected-assertion', unexpected, 1);
      missingAnchor.finalClassification = 'invalid-regression-test';
      report.negativeChecks.push(missingAnchor);
    }
    if (test.record.category === 'image') {
      const unsettled = await execute(test, 'pending-resource', pending, 1);
      unsettled.finalClassification = 'inconclusive';
      report.negativeChecks.push(unsettled);
    }
  }
  for (const path of paths) report.cleanControls.push(await inspect(clean, path));

  const categories = report.tests.map(test => test.record.category).sort().join(',');
  report.acceptance = {
    expectedCategories: categories === 'exception,image,link',
    allPairsVerified: report.tests.length === 3 &&
      report.tests.every(test => test.finalClassification === 'regression-verified'),
    allClean: report.cleanControls.every(entry =>
      entry.observation.state === 'available' && entry.observation.hasMain && entry.observation.initialized &&
      entry.findings.length === 0 && [...entry.observation.links, ...entry.observation.images].every(resource => resource.state === 'healthy')),
    negativesDistinguished: report.negativeChecks.length === 5 && report.negativeChecks.every(entry => {
      if (entry.intendedFailureMatch) return false;
      if (entry.variant === 'corrected-unavailable') {
        return entry.outcome === 'infrastructure-failure' && entry.finalClassification === 'verification-incomplete';
      }
      return entry.variant === 'pending-resource' ? entry.outcome === 'inconclusive' :
        entry.outcome === 'unexpected-assertion-failure';
    }),
  };
  if (!Object.values(report.acceptance).every(Boolean)) process.exitCode = 1;
} catch (error) {
  report.error = error.message;
  process.exitCode = 1;
} finally {
  const cleanup = await Promise.allSettled([...servers.map(server => server.close()), browser?.close()]);
  const failedCleanup = cleanup.filter(result => result.status === 'rejected');
  if (failedCleanup.length) {
    report.cleanupErrors = failedCleanup.map(result => result.reason.message);
    process.exitCode = 1;
  }
  report.durationMs = elapsed(started);
  await writeFile(reportFile, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({
    primaryExecutions: report.tests.flatMap(test => test.runs).length,
    negativeExecutions: report.negativeChecks.length,
    cleanControls: report.cleanControls.length,
    acceptance: report.acceptance, durationMs: report.durationMs, error: report.error,
    cleanupErrors: report.cleanupErrors,
  }));
}
