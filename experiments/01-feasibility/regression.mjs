import { findings, observe } from './observe.mjs';

const healthyAssertions = {
  link: 'The observed source anchor is available and its current same-origin destination returns 2xx.',
  image: 'The observed image element loads and decodes a successful resource with positive intrinsic width.',
  exception: 'The main region is available, the identified exception is absent during the observation window, and initialization is healthy.',
};

export function generate(record) {
  const { id, category, path, locator, signature } = record;
  const spec = { id, category, path, locator, signature, expectedAssertion: healthyAssertions[category] };
  // JSON keeps observed strings as data inside this known module template.
  return `import { runRegression } from '../regression.mjs';

export const spec = ${JSON.stringify(spec, null, 2)};
export const run = (browser, origin) => runRegression(spec, browser, origin);
`;
}

function matchesLocator(candidate, locator) {
  return locator.id ? candidate.id === locator.id : candidate.index === locator.index &&
    (candidate.text ?? candidate.alt) === (locator.text ?? locator.alt);
}

export function sameFinding(expected, actual) {
  return expected.category === actual.category && expected.path === actual.path &&
    (!expected.locator || (actual.locator && matchesLocator(actual.locator, expected.locator))) &&
    JSON.stringify(expected.signature) === JSON.stringify(actual.signature);
}

export async function runRegression(spec, browser, origin) {
  const evidence = await observe(browser, origin, spec.path);
  const result = (outcome, reason = null) => ({ outcome, reason, evidence });
  if (evidence.state === 'infrastructure') return result('infrastructure-failure', evidence.reason);
  if (evidence.state !== 'available') return result('inconclusive', evidence.reason);
  if (!evidence.hasMain) return result('unexpected-assertion-failure', 'Expected main region is missing');

  const candidates = findings(evidence);
  if (spec.category === 'exception') {
    if (candidates.some(candidate => sameFinding(spec, candidate))) {
      return result('intended-assertion-failure', `Observed exception: ${spec.signature.message}`);
    }
    if (evidence.exceptions.length) return result('unexpected-assertion-failure', 'A different initialization exception occurred');
    if (!evidence.initialized) return result('unexpected-assertion-failure', 'Initialization marker is missing');
    return result('pass');
  }

  const elements = spec.category === 'link' ? evidence.links : evidence.images;
  const element = elements.find(candidate => matchesLocator(candidate, spec.locator));
  if (!element) return result('unexpected-assertion-failure', 'Observed element is missing or out of scope');
  if (element.state === 'healthy') return result('pass');
  if (element.state === 'network-failure' || element.networkFailure === 'net::ERR_CONNECTION_REFUSED') {
    return result('infrastructure-failure', element.reason || element.networkFailure);
  }
  if (element.state === 'inconclusive') return result('inconclusive', 'Resource state did not settle within the observation bounds');
  if (candidates.some(candidate => sameFinding(spec, candidate))) {
    return result('intended-assertion-failure', `Observed ${spec.category} defect signature ${JSON.stringify(spec.signature)}`);
  }
  return result('unexpected-assertion-failure', 'Observed failure differed from the reproduced signature');
}

export function classifyPair(defective, corrected) {
  if (defective.some(record => !record.intendedFailureMatch)) return 'invalid-regression-test';
  if (defective.length !== 3 || corrected.length !== 3 || corrected.some(record => record.outcome !== 'pass')) {
    return 'verification-incomplete';
  }
  const checksums = new Set([...defective, ...corrected].flatMap(record => [record.sourceChecksum, record.sourceChecksumAfter]));
  return checksums.size === 1 ? 'regression-verified' : 'invalid-regression-test';
}
