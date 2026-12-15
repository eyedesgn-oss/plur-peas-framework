// The example has no model, network, storage or deployment dependency.
const choices = Object.freeze({
  goal: ['browse-products'],
  catalogueSource: ['fixture'],
  enquiry: ['yes', 'no'],
  checkout: ['yes', 'no'],
  payment: ['demo-provider'],
  delivery: ['pickup', 'shipping'],
});

const baseQuestions = ['goal', 'catalogueSource', 'enquiry', 'checkout'];
const checkoutQuestions = ['payment', 'delivery'];

export function activeQuestions(answers) {
  return answers.checkout === 'yes'
    ? [...baseQuestions, ...checkoutQuestions]
    : [...baseQuestions];
}

export function prepareCatalogueBrief(answers, approved = false) {
  if (answers === null || typeof answers !== 'object' ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(answers))) {
    throw new TypeError('Expected an object with catalogue answers.');
  }
  if (typeof approved !== 'boolean') throw new TypeError('Expected a separate approval decision.');

  // ASVS 2.2.1: only allowlisted active answers reach the export.
  const active = activeQuestions(answers);
  const errors = [];
  const selected = {};
  for (const id of active) {
    if (!Object.hasOwn(answers, id) || !choices[id].includes(answers[id])) errors.push(id);
    else selected[id] = answers[id];
  }
  if (errors.length) return { activeQuestions: active, errors, brief: null, handoff: null };

  const checkout = selected.checkout === 'yes';
  const enquiryForm = selected.enquiry === 'yes';
  const brief = {
    schemaVersion: '0.1',
    questionSetVersion: '0.1',
    siteType: 'catalogue',
    goal: enquiryForm ? 'Let visitors browse products and request a quote' : 'Let visitors browse products',
    features: { catalogue: true, checkout, enquiryForm },
    requirements: {
      catalogue: { collections: ['Sample collection'], source: 'synthetic fixture' },
      ...(checkout ? { checkout: { payment: selected.payment, delivery: selected.delivery } } : {}),
      ...(enquiryForm ? { enquiryForm: { fields: ['name', 'email', 'product'], recipientRole: 'sales' } } : {}),
    },
    approval: approved ? 'approved' : 'pending',
  };
  if (!approved) return { activeQuestions: active, errors, brief, handoff: null };

  const handoff = {
    task: 'Build a product listing and detail page using the synthetic catalogue.',
    acceptanceCriteria: [
      'The listing contains the fixture product and links to its detail page.',
      enquiryForm ? 'The enquiry form requires a name, email and product.' : 'No enquiry form is shown.',
      checkout ? 'Show the selected demo payment and delivery options; do not make real payments.'
        : 'No checkout controls or payment collection are present.',
    ],
  };
  return { activeQuestions: active, errors, brief, handoff };
}
