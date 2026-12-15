import { prepareCatalogueBrief } from '../brief/catalogue-example.mjs';

const options = new Set(process.argv.slice(2));
const allowed = ['--checkout', '--pending', '--no-enquiry'];
if ([...options].some((option) => !allowed.includes(option))) {
  console.error('Usage: node examples/dynamic-brief.mjs [--checkout] [--pending] [--no-enquiry]');
  process.exitCode = 2;
} else {
  const checkout = options.has('--checkout');
  // Simulate a user who filled checkout fields, then turned checkout off.
  const answers = {
    goal: 'browse-products', catalogueSource: 'fixture', enquiry: options.has('--no-enquiry') ? 'no' : 'yes',
    checkout: checkout ? 'yes' : 'no', payment: 'demo-provider', delivery: 'pickup',
  };
  // Pre-recorded demo decision; production approval is not implemented here.
  const result = prepareCatalogueBrief(answers, !options.has('--pending'));
  console.log(JSON.stringify(result, null, 2));
}
