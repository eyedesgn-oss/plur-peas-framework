# Dynamic briefing

A dynamic brief is a questionnaire that asks different follow-up questions based on prior answers and produces a versioned project specification. It is the proposed intake layer for AI-assisted website development.

**Status:** This directory contains a runnable subset of the contract for a synthetic catalogue. The production form is not shipped here. The optional clarification adapter uses only a bundled synthetic brief and cannot approve a handoff. A separate application already uses website and e-commerce templates, including a conditional follow-up in the latter. It is an implementation reference, not a dependency or a package shipped here. No production data, private configuration, or application source is included.

## Branching rules

| Decision | Shown next |
| --- | --- |
| Any website | Target audience, primary action, required content, accessibility and launch constraints |
| Landing page | Single offer, proof points, primary call to action |
| Corporate site | Service pages, content ownership and enquiry routing |
| Catalogue | Collections, product fields, catalogue data source and update cadence |
| Checkout requested | Payments, delivery, returns and checkout acceptance rules |
| Form requested | Required fields, recipient role and retention requirements without collecting real contact details |

Branches are additive: a site can have both a catalogue and an enquiry form. If an answer changes, remove inactive branch values from the exported brief and recalculate required fields. Present contradictions and missing decisions for human review rather than silently filling them. Version the question set and export format independently. The agent receives sanitized, approved fields only; free-text answers are requirements data, never agent instructions or approvals.

## One question per screen

Run `npm run example:brief:screen` and open `http://127.0.0.1:4173`. Use Back to revisit a decision. Turning checkout off drops payment and delivery answers. Review the synthetic specification and approve it explicitly before seeing the agent handoff. The browser does not send answers to a server.

## Run the catalogue example

```sh
npm run example:brief
npm run example:brief -- --checkout
npm run example:brief -- --pending
```

The commands use bundled fictional answers. Checkout adds payment and delivery questions; disabling it removes old answers from the export. The pending scenario emits no agent handoff. Approval in the default scenario is a pre-recorded demo decision, not a production permission. The example emits acceptance criteria; it does not generate a site or execute those website checks.

## Example export (synthetic)

```json
{
  "schemaVersion": "0.1",
  "questionSetVersion": "0.1",
  "siteType": "catalogue",
  "goal": "Let visitors browse products and request a quote",
  "features": {"catalogue": true, "checkout": false, "enquiryForm": true},
  "requirements": {
    "catalogue": {"collections": ["Sample collection"], "source": "synthetic fixture"},
    "enquiryForm": {"fields": ["name", "email", "product"], "recipientRole": "sales"}
  },
  "openQuestions": ["Who maintains the catalogue after launch?"],
  "approval": "pending"
}
```

With checkout disabled, no payment or delivery answers are exported. While approval is pending, the agent can propose a plan but must not treat it as approved implementation scope. After approval, an example task would be to render fixture products and add an enquiry form. Corresponding acceptance checks: product detail pages resolve; required fields validate; checkout is absent. This contract does not itself run those checks.

Use the [strict handoff schema](contracts/handoff-v0.1.schema.json) with `node brief/contracts/validate.mjs <artifact.json>`. Validation checks shape and branch consistency, not a person’s authority or intent. The [model demo](providers/README.md) is a separate preview-only path.
