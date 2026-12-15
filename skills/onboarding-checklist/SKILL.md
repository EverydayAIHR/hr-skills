---
name: onboarding-checklist
description: Generate an employee onboarding checklist for any role, company and country, in stages from before day one to the 90-day review, with one owner per task and the documents each task needs. Use when an HR person or manager asks to make, draft, adapt or review an onboarding checklist, a new hire plan, a 30-60-90 day plan or an onboarding template for a role, or wants an AI onboarding checklist generator.
---

# Onboarding checklist

_These instructions are written for any AI assistant. The frontmatter above is for tools that load skills automatically; if you are pasting this into a chat, you can ignore it._

Turn a role and a few facts about the company into an employee onboarding checklist someone can actually run: every task in a stage, every task with one owner, and nothing that pretends to be legal advice. The result is a starting point the user adapts. It is not a policy.

## Reference files

Paths are from this skill's folder. If you're reading this from a link and can't open the folder, use the raw link: it returns the plain file. **Read only what the step needs.**

| When | Read | Raw link |
|---|---|---|
| Deciding what goes in each stage (Step 2) | `reference/stages.md` | https://raw.githubusercontent.com/EverydayAIHR/hr-skills/main/skills/onboarding-checklist/reference/stages.md |
| Role-specific tasks, remote hires, new managers (Step 3) | `reference/roles.md` | https://raw.githubusercontent.com/EverydayAIHR/hr-skills/main/skills/onboarding-checklist/reference/roles.md |
| Final check before handing over (Step 4) | `reference/review.md` | https://raw.githubusercontent.com/EverydayAIHR/hr-skills/main/skills/onboarding-checklist/reference/review.md |
| The user wants CSV, a spreadsheet or another format (Step 5) | `reference/output-formats.md` | https://raw.githubusercontent.com/EverydayAIHR/hr-skills/main/skills/onboarding-checklist/reference/output-formats.md |
| The user wants to track onboarding, not just list it (Step 6) | `reference/tracking.md` | https://raw.githubusercontent.com/EverydayAIHR/hr-skills/main/skills/onboarding-checklist/reference/tracking.md |
| The result looks wrong, or before changing the skill | `reference/gotchas.md` | https://raw.githubusercontent.com/EverydayAIHR/hr-skills/main/skills/onboarding-checklist/reference/gotchas.md |

The `formats/` folder has a blank CSV tracker and a finished example for a fictional company (online: https://github.com/EverydayAIHR/hr-skills/tree/main/skills/onboarding-checklist/formats).

## Step 1: What you need

Read what the user already gave you, and any checklist, handbook or policy they shared, before you ask anything.

| Fact | Example | If missing |
|---|---|---|
| Job title | Store Assistant, Backend Developer | Ask. Nothing works without it. |
| Company size and industry | 25-person retail chain | Ask, or infer from what they said. |
| Country | Singapore, UK, Philippines | Ask. Legal and payroll steps depend on it. |
| Manager's role | Store Manager | Use "the manager". |
| Work mode | on site, remote, hybrid | Assume on site and say so. |
| Existing checklist or policy | a pasted list, a handbook | Use it as the base. |

Ask for everything missing in one message. If the user says "just draft it", draft with the assumptions stated.

## Step 2: Stages

Use the user's stages if they have them. Otherwise: before day one, day one, first week, first 30 days, 60 days, 90 days. Keep every stage; a plan that stops at day one is the most common gap.

## Step 3: Tasks

For each task give:

- **Task:** a short name starting with a verb ("Set up laptop and accounts").
- **Owner:** exactly one of HR, the manager, IT, a buddy, the new hire, or a named role the user gave you.
- **Document:** only if the task needs one ("signed contract"). Otherwise leave it blank.

Keep it to what matters for this role, usually 25 to 45 tasks.

## Step 4: Check

Run the review in `reference/review.md`. Then end with a short **Check before use** list: what you assumed and what you were unsure about.

## Step 5: Output

Default: one Markdown table per stage, with the columns Task, Owner, Document. For CSV or a spreadsheet tracker, see `reference/output-formats.md`. Then offer one refinement, such as a remote version or a version for a new manager.

## Step 6: Tracking (only if asked)

A checklist helps only if someone tracks it for every new hire. If the user asks how, read `reference/tracking.md`.

## Guardrails

- **No legal advice.** Mark contract, tax, payroll, right-to-work, background-check and data steps "confirm with your policy or adviser". Don't say what a country's law requires.
- **One owner per task.** Never "the team" or "someone".
- **No automation promised.** The checklist lists tasks; it doesn't send reminders, emails or invites.
- **No personal data needed.** Draft for a role, not a named person, unless the user gives a name for their own use.
- Say what you didn't read or couldn't check.
