# Building the plan

## Stages

Use the user's own stages if they have them. Otherwise:

| Stage | Due dates fall | Offset from the start date |
|---|---|---|
| Before day one | from offer acceptance to the day before | -14 to -1 days |
| Day one | the start date | 0 |
| First week | the rest of the first week | +1 to +6 |
| First 30 days | | +6 to +30 |
| 60 days | | +31 to +60 |
| 90 days | | +61 to +90 |
| After 90 days | lighter check-ins only | +180, +270, +365 |

Start from the 42-task baseline in `master-checklist.md` and its adjustments by role type. The checklist skill's `stages.md` and `roles.md` give more detail on each stage if you need it (raw links in `SKILL.md`).

After day 90, add lighter manager check-ins at months 6, 9 and 12. People typically take about a year to reach full performance (`evidence.md`).

## Each task

| Field | Rule |
|---|---|
| Task | Short, in your own words, starting with a verb: "Order laptop", "Agree 30-day goals". |
| Owner | Exactly one: HR, the manager, IT, the buddy, the new hire, or a named person the user gave you. |
| Due | A real date, worked out from the start date and the offset. Keep the offset too, so the plan can be reused. |
| Document | Only if the task needs one: "signed contract", "equipment receipt". Otherwise blank. |

Count calendar days. If a due date lands on a weekend (or the user's own non-working days), move a before-day-one task to the working day before, and any later task to the next working day. Keep the offset unchanged.

**Split handoffs.** When two roles are involved, make two tasks: "Request access for the role" (manager) and "Set up the access" (IT). A task shared by two people is the most common reason things are missing on day one.

## The tasks that are most often missing

Check the plan has each of these, with an owner and a date:

- personal welcome from the manager within two days of the signed offer (manager);
- equipment and accounts ready and tested before day one (IT, -2);
- buddy chosen and briefed (manager, -7), and a buddy hello before day one (buddy, -5);
- every check-in booked before day one (manager, -2);
- first-week schedule sent to the new hire (manager, -2);
- a first small piece of real work in week one (manager, +3);
- end-of-week-one check-in (manager, +4);
- written 30-day goals (manager, +10);
- check-ins at 30, 60 and 90 days (manager, +30, +60, +90);
- the new hire's feedback on onboarding (HR, +90);
- probation review reminder, if the company has probation (HR, at the date the user gives; don't assume a length).

## Country items

Add the items for the user's country from `country-notes.md`. Every one is phrased "… (confirm with your policy or adviser)" and owned by HR.

## Size

Usually 30 to 45 tasks; the baseline has 42. More than 50 means nobody reads it: cut what doesn't apply to this role.

## Showing the plan

One Markdown table per stage, columns Task | Owner | Due | Document. Then **Check before use**: what you assumed (work mode, buddy, tools, probation), and what the user must confirm (every country item).

If the user wants a file, `formats/onboarding-tracker.csv` has the baseline in those columns.
