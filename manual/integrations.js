// Where the records of a holding (companies, units, departments, people) come from.
// The manual has one text per tab, and the parts that change are marked in it:
//
//   <!-- only: system -->
//   ## How to create a company
//   …
//   <!-- only: wfs successfactors -->
//   ## Where a company comes from
//   It comes from {provider}…
//   <!-- end -->
//
// What is outside the marks shows to everyone. `{provider}` is the name of the integration.

/** `system`: everything is typed in clockin.it, no integration. */
export const DEFAULT_INTEGRATION = 'system';
export const INTEGRATIONS = Object.freeze({
  system: { provider: null },
  wfs: { provider: 'WFS' },
  successfactors: { provider: 'SuccessFactors' },
});

/** The integration of each holding. A new customer with an integration = one line here. Not listed: `system`. */
export const HOLDINGS = Object.freeze({
  'leroymerlin-bra': 'successfactors',
  'pilgrims-mex': 'wfs',
});

export function integrationOf(holding) {
  return Object.hasOwn(HOLDINGS, holding ?? '') ? HOLDINGS[holding] : DEFAULT_INTEGRATION;
}

const MARK = /^<!-- (?:only: ([a-z ]+)|end) -->$/;

/** The markdown of one integration. A wrong mark throws, so the tests find it before the reader does. */
export function markdownFor(markdown, integration) {
  const { provider } = INTEGRATIONS[integration];
  const lines = [];
  let only = null;
  for (const line of markdown.split(/\r?\n/)) {
    const mark = line.trim().match(MARK);
    if (!mark) {
      if (/^\s*<!--\s*(?:only|end)\b/i.test(line)) throw new Error(`Bad mark: ${line}`);
      if (!only || only.includes(integration)) lines.push(line);
      continue;
    }
    const names = mark[1]?.trim().split(/ +/) ?? null;
    if (!names && !only) throw new Error('"end" without "only"');
    for (const name of names ?? []) if (!Object.hasOwn(INTEGRATIONS, name)) throw new Error(`Unknown integration: ${name}`);
    only = names;
  }
  if (only) throw new Error(`"only: ${only.join(' ')}" without "end"`);
  const text = lines.join('\n').replace(/\n{3,}/g, '\n\n');
  if (!provider && text.includes('{provider}')) throw new Error('{provider} outside the parts of an integration');
  return text.replaceAll('{provider}', provider ?? '');
}
