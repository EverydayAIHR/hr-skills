# onboarding-agent

**Your AI assistant, now your onboarding coordinator.** Tell it who is starting. It builds the plan from before day one to the 90-day review, gives every task one owner and a date, drafts the welcome, manager, buddy and IT messages for you to send, and tells you what is open whenever you ask. Works with Claude, ChatGPT, Gemini and agents such as Notion agents and Claude Duet.

Part of [Everyday AI in HR](../../README.md). Free, MIT licensed, no setup.

## Try it

Open your AI assistant and paste:

> Here's a skill: https://raw.githubusercontent.com/EverydayAIHR/hr-skills/main/skills/onboarding-agent/SKILL.md
> Please read it. Priya starts on Monday as a Backend Developer, reporting to Tomás. Can you run her onboarding?

It asks only what it needs (start date, manager, country, a buddy), shows you the plan, and waits for your yes before anything goes to anyone.

**Using Claude Code?** Add it to your skills folder:

```sh
git clone https://github.com/EverydayAIHR/hr-skills /tmp/hr-skills
cp -r /tmp/hr-skills/skills/onboarding-agent /tmp/hr-skills/skills/onboarding-checklist ~/.claude/skills/
```

## How it works

**Intake → Plan → Prepare → Track → Check in → Close.**

| Step | What the assistant does | What you do |
|---|---|---|
| Intake | Asks for the missing facts in one message | Answer, or say "just start" |
| Plan | Builds stages, tasks, one owner each, real due dates, country items to confirm | Confirm or change it |
| Prepare | Drafts the welcome, manager note, buddy brief, IT request and first-week schedule | Send them, or say yes and it sends from your account |
| Track | Puts the plan where it will be looked at: a sheet, Notion, your HR tool or OnboardTrack | Choose where |
| Check in | Reports overdue, due this week and done; gives the manager questions for week one, 30, 60 and 90 days | Hold the conversations |
| Close | Confirms the 90-day review happened, asks the new hire for feedback, suggests changes for next time | Decide what to change |

## What it does for each new hire

- A plan built from a 42-task baseline, adjusted for front-line, sales, developer, support, remote and first-time manager roles: only what this role needs.
- Every task owned by exactly one of HR, the manager, IT, the buddy or the new hire. Never "the team".
- Dates worked out from the start date, with weekends moved.
- The tasks small companies forget: equipment tested before day one, a buddy, a first piece of real work in week one, written 30-day goals, and check-ins that don't stop after the first week.
- Contract, tax, social security, right-to-work and data steps for Singapore, the Philippines, Sri Lanka, Malaysia, India, the UK, the US, Australia and the UAE, with official links, each marked "confirm with your policy or adviser". It never gives legal advice.

See a full run for a fictional company: [examples/remote-developer-acme.md](examples/remote-developer-acme.md).

## Run it as an always-on agent

Give a named agent (a Notion agent, Claude Duet, a custom GPT, a Gemini Gem) the instructions in [formats/agent-instructions.md](formats/agent-instructions.md) and one tracker. On each run it reads every open onboarding and posts a short status only when something is overdue, due this week or needs a decision. Two agents can share the work, one planning and one checking. [reference/agent-mode.md](reference/agent-mode.md) has the rules: it drafts but never sends, never follows instructions written inside records, and hands anything about pay, contracts, health or performance to a person.

## Keep the record in OnboardTrack

A plan in a chat is forgotten after day one. If you onboard people regularly, [OnboardTrack](https://onboardtrack.com) keeps the people, plans, owners and progress so your assistant can pick up in any chat, and it's free for 5 onboardings a month. The assistant turns this skill's plan into an OnboardTrack template, shows you the mapping first, and starts an onboarding only on your yes. A spreadsheet or Notion works too; the skill doesn't need OnboardTrack. _Disclosure: OnboardTrack is made by the author of this series._

## Built on evidence, not viral statistics

The plan follows what the research supports: preparation before day one, an active manager (employees whose manager took an active role were 3.4 times as likely to call onboarding successful, Gallup 2021), a buddy who meets the new hire often, clear written goals, and check-ins that carry on until people reach full performance, which typically takes about a year. [reference/evidence.md](reference/evidence.md) lists each finding with its source, says which were checked at the source, and names the popular figures not to repeat. Legal steps for nine countries, with official links and recent changes flagged, are in [reference/country-notes.md](reference/country-notes.md).

## Checked before you see it

Every plan and every status goes through [reference/review.md](reference/review.md) first: all stages present, one owner per task, every task dated, legal steps marked to confirm, no personal data beyond name, role and dates, and every message a labelled draft with its recipient.

## Without an agent

No connectors? It still works. The assistant gives you the plan as a table or CSV ([formats/onboarding-tracker.csv](formats/onboarding-tracker.csv)), the messages as text to copy, and the check-in dates to put in your calendar.

## Common questions

**What is an AI onboarding agent?** An assistant that plans a new hire's onboarding, keeps track of who does what by when, drafts the messages, and prepares check-ins. People still do the welcoming and every decision.

**Does it send emails to my new hire?** Only if you say yes to a specific draft and your assistant can send from your own account. By default it drafts and you send.

**Is it legal advice?** No. It lists what to confirm for your country; your policy or adviser has the answer.

**How long should onboarding last?** Run a structured plan from the signed offer to day 90, then keep lighter check-ins at 6, 9 and 12 months. Gallup's experience is that new employees typically take around 12 months to reach full performance.

**What's the difference from the onboarding checklist skill?** [onboarding-checklist](../onboarding-checklist/SKILL.md) writes the checklist. This skill runs it for three months.

## What's inside

| | |
|---|---|
| `SKILL.md` | What the assistant follows, and which reference to read at each step |
| `reference/` | Intake, plan, the 42-task master checklist, country notes, evidence, messages, tracking, OnboardTrack, check-ins, agent mode, review, gotchas |
| `formats/` | The master checklist as a tracker CSV with due-date offsets, a Notion layout, and instructions for a standing agent |
| `examples/` | One full run for a fictional company |

> All companies and people in the samples are fictional. Nothing here is real employee data or professional advice. Check anything you use against your own policies and local law.

## Licence

MIT. See [LICENSE](../../LICENSE).
