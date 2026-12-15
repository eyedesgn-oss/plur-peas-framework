import { existsSync } from 'node:fs';
import { readArtifact, validateHandoffArtifact } from '../brief/contracts/validate.mjs';
import { createInterface } from 'node:readline/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { prepareCatalogueBrief } from '../brief/catalogue-example.mjs';
import { clarifySyntheticBrief } from '../brief/providers/clarifications.mjs';

const [command, ...args] = process.argv.slice(2);
const help = 'Usage: node bin/framework.mjs <init | brief | screen | validate | ideas | site>\n' +
  '  init                            Interactive synthetic brief; writes JSON to stdout\n' +
  '  brief [--checkout] [--pending] [--no-enquiry]  Synthetic brief\n' +
  '  screen                          Local browser brief\n' +
  '  validate <artifact.json>        Check approved synthetic handoff contract\n' +
  '  ideas [fixture|openai|local]     Draft clarifications for synthetic data only\n' +
  '  site <artifact.json> [--check]   Validate approved scope; optionally launch the starter';
const path = (relative) => fileURLToPath(new URL('../' + relative, import.meta.url));
function script(relative) {
  const result = spawnSync(process.execPath, [path(relative), ...args], { stdio: 'inherit' });
  if (result.error) throw new Error('Could not launch the local workflow step.');
  process.exitCode = result.status ?? 1;
}
function site() {
  if (!args[0] || args[0].startsWith('-') || args.length > 2 || (args[1] && args[1] !== '--check')) {
    throw new Error('Usage: node bin/framework.mjs site <artifact.json> [--check]');
  }
  let artifact;
  try { artifact = readArtifact(args[0]); }
  catch { throw new Error('Expected a readable UTF-8 JSON artifact (maximum 16 KiB).'); }
  if (!validateHandoffArtifact(artifact).ok) throw new Error('An approved synthetic handoff is required.');
  if (artifact.brief.features.checkout || artifact.brief.features.enquiryForm) {
    throw new Error('The read-only website starter does not implement checkout or enquiries.');
  }
  console.log('Approved read-only catalogue scope matches the website starter.');
  if (args[1] === '--check') return;
  const dir = path('examples/website-starter');
  const next = path('examples/website-starter/node_modules/next/dist/bin/next');
  if (!existsSync(next)) throw new Error('Install starter dependencies with npm --prefix examples/website-starter ci.');
  const result = spawnSync(process.execPath, [next, 'start', '--hostname', '127.0.0.1', '--port', '3100'], { cwd: dir, stdio: 'inherit' });
  if (result.error) throw new Error('Could not launch the local website starter.');
  process.exitCode = result.status ?? 1;
}
async function init() {
  if (!process.stdin.isTTY) throw new Error('Run init in a terminal, or use brief for non-interactive JSON.');
  const rl = createInterface({ input: process.stdin, output: process.stderr });
  async function pick(question, values) {
    const answer = (await rl.question(question + ' [' + values.join('/') + '] ')).trim().toLowerCase();
    if (!values.includes(answer)) throw new Error('Unexpected answer; no artifact was written.');
    return answer;
  }
  try {
    process.stderr.write('Fictional catalogue starter. Answers will not leave this terminal.\n');
    const enquiry = await pick('Include an enquiry requirement?', ['yes', 'no']);
    const checkout = await pick('Include checkout?', ['yes', 'no']);
    const delivery = checkout === 'yes' ? await pick('Which fictional delivery mode?', ['pickup', 'shipping']) : undefined;
    const answers = { goal: 'browse-products', catalogueSource: 'fixture', enquiry, checkout,
      ...(delivery ? { delivery, payment: 'demo-provider' } : {}) };
    process.stderr.write(JSON.stringify(prepareCatalogueBrief(answers).brief, null, 2) + '\n');
    const approve = await pick('Approve this fictional brief for a demo handoff?', ['yes', 'no']);
    console.log(JSON.stringify(prepareCatalogueBrief(answers, approve === 'yes'), null, 2));
  } finally { rl.close(); }
}
try {
  if (!command || command === '--help') console.log(help);
  else if (command === 'init' && args.length === 0) await init();
  else if (command === 'brief') script('examples/dynamic-brief.mjs');
  else if (command === 'screen' && args.length === 0) script('examples/serve-brief-screen.mjs');
  else if (command === 'validate') script('brief/contracts/validate.mjs');
  else if (command === 'site') site();
  else if (command === 'ideas' && args.length <= 1) {
    const result = await clarifySyntheticBrief({ provider: args[0] ?? 'fixture' });
    console.log(JSON.stringify(result, null, 2));
  } else { console.error(help); process.exitCode = 2; }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
