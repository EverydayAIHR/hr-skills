# Building the plan

## Stages

Use the user's own stages if they have them. Otherwise:

| Stage | Due dates fall | Offset from the start date |
|---|---|---|
| Before day one | from offer acceptance to the day before | -14 to -1 days |
| Day one | the start date | 0 |
| First week | days 1 to 5 | +1 to +5 |
| First 30 days | | +6 to +30 |
| 60 days | | +31 to +60 |
| 90 days | | +61 to +90 |

What goes in each stage is in the checklist skill's `stages.md`; role additions are in its `roles.md`. Read both before drafting (raw links in `SKILL.md`).

## Each task

| Field | Rule |
|---|---|
| Task | Short, in your own words, starting with a verb: "Order laptop", "Agree 30-day goals". |
| Owner | Exactly one: HR, the manager, IT, the buddy, the new hire, or a named person the user gave you. |
| Due | A real date, worked out from the start date and the offset. Keep the offset too, so the plan can be reused. |
| Document | Only if the task needs one: "signed contract", "equipment receipt". Otherwise blank. |

Count calendar days. If a due date lands on a weekend, move it to the Friday before (or the user's working-week rule if they gave one) and keep the offset unchanged.

## The tasks that are most often missing

Check the plan has each of these, with an owner and a date:

- welcome message from the manager before day one (manager, -3);
- equipment and accounts ready and tested before day one (IT, -2);
- buddy chosen and briefed (manager, -5);
- first-week schedule sent to the new hire (manager, -2);
- a first small piece of real work in week one (manager, +3);
- end-of-week-one check-in (manager, +5);
- written 30-day goals (manager, +10);
- check-ins at 30, 60 and 90 days (manager, +30, +60, +90);
- the new hire's feedback on onboarding (HR, +90);
- probation review reminder, if the company has probation (HR, at the date the user gives; don't assume a length).

## Country items

Add the items for the user's country from `country-notes.md`. Every one is phrased "… (confirm with your policy or adviser)" and owned by HR.

## Size

Usually 30 to 45 tasks. More than 50 means nobody reads it: cut what doesn't apply to this role.

## Showing the plan

One Markdown table per stage, columns Task | Owner | Due | Document. Then **Check before use**: what you assumed (work mode, buddy, tools, probation), and what the user must confirm (every country item).

If the user wants a file, use `formats/onboarding-tracker.csv`'s columns.
