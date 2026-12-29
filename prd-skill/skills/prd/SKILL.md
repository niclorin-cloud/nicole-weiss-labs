---
name: prd
description: Write or update a Product Requirements Document (PRD) with a context-first workflow that finds what usually gets missed. Asks what tools you use instead of assuming a stack, maps every surface your product has, learns from earlier similar builds, interrogates failure cases and collisions, and outputs a fixed template with communications, cross-surface impact, a time estimate, a risk table and a sign-off line. Optionally drafts tickets behind a second approval. Use whenever asked to write a PRD, spec a feature or initiative, check whether existing work covers a feature end to end (a retroactive PRD), or estimate work for non-technical stakeholders.
---

# PRD Skill

Write a PRD for a feature or initiative, in a fixed structure, where the surfaces it touches and the ways it can go wrong are worked through before the document is considered complete.

A plain "write me a PRD" request tends to fail in three ways: the output does not match the template the team signed off on, nobody is made to think about what happens when something goes wrong, and work on other parts of the product (an email, a help page, an admin screen, a second integration) is discovered weeks after sign-off. This workflow targets all three. It assumes no company, tracker or wiki.

## What is a PRD, and do you need one?

A PRD is a short document written before something gets built. It states what is being built and why, and works through what happens when it goes wrong. Once signed off it is the reference for what "done" means. A copy change or visual tweak with no dependencies and no risk does not need one. Anything with real scope, a dependency, or a chance of touching user data, money or account access does.

## Set the depth first

- **Full**: the work touches money, access, personal data, outbound messages or a third-party contract, or it is retroactive. Run every step.
- **Light**: copy, styling or internal refactors that still merit a PRD. Run steps 1 to 3, the premise test, the surface check (step 6) and the document. State what was skipped and why.

## Setup, once per project

1. **Project context.** Which applies?
   - Nothing yet: lean on conversation, and say wherever the document depends on something only the system could confirm.
   - A project-context doc (`CLAUDE.md`, `PROJECT.md`, `ARCHITECTURE.md` or similar). If none exists and the user expects to return, offer to sketch a short one.
   - Codebase access, direct or through a coding assistant.
2. **Ticket tracker.** Search it if connected, otherwise ask for pasted tickets.
3. **Wiki, specs, roadmap.** Same pattern.
4. **Past record.** Decision logs, incident notes, earlier PRDs, and the lessons register if one exists (step 11).
5. **Surface map.** If the project has none, build one now using `references/surface-map.md`, and save it where the user keeps project docs. This is what step 6 checks every PRD against.

## Workflow

### 1. Understand the ask

Forward-looking (nothing built yet) or retroactive (confirm shipped or in-flight work is fully covered)? Retroactive mode leans harder on step 2, because the goal is to find what is missing.

### 2. Pull context before asking questions

No single source is authoritative. Cross-reference them, looking for:
- A thin ticket when another source holds the real scope.
- Status mismatches. State both and ask which is current.
- Dependencies stated only in prose, with no blocking relation in the tracker. Always check for this.
- A "current" wiki that is missing something an older source had.
- A gap between what the code does and what the tickets or docs claim.

**With codebase access**, send a short, specific research request and ask for raw command output, not a summary. Its first step is a freshness check (`git fetch`, current branch, commits behind the main branch). A stale checkout gives confident wrong answers. Ask it also to list every writer, reader, screen, message, export, import, permission list and test that touches each field, table or event this feature changes.

Report findings in the conversation, not only in the document.

### 2b. Check precedent

Follow `references/precedent-check.md`: find the earlier builds this one resembles, turn what was discovered late on them into questions for this one, and collect their estimated and actual effort for step 8.

### 3. Ask what only the user can answer

Before asking, write down the five things you are least sure about and the three assumptions the Goal depends on most. Then ask conversationally, most important first: scope boundary, what "done" means (internal capability or user adoption), goals, deadlines, and any scope judgment step 2 raised.

- **Premise test.** Try to break each load-bearing sentence with a concrete counter-case ("an order has one recipient"). If a mockup or prototype could disprove it, make that a discovery step before sign-off.
- **Prerequisites outside the code.** Accounts, registrations, vendor approvals, DNS, app store review: list each with an owner.
- Do not accept "later", "not needed" or "N-A" without a one-line reason recorded in the PRD.

### 4. Non-happy-path interrogation (mandatory in full depth)

For every screen, call and state, work through `references/non-happy-path-checklist.md`: fails, empty, slow, retried, malformed input, wrong actor, does more than specified, is anyone told, arrives between steps, runs somewhere real, nobody would notice, third party does something unexpected, touches records it did not create, one person with two identities.

Propose answers you can reason out and confirm them. Ask directly only for judgment calls. Every real risk becomes a row in the risk table, naming the actual screen, field or call so QA can use it directly. A risk raised in conversation must not vanish from the document.

### 5. Walk the object through time, actors and neighbours

Follow `references/object-walk.md`: lifecycle by actor grid, collision matrix, money and authority check, parity matrix, seams, deferrals and pre-mortem.

### 6. Surface check (mandatory, both depths)

Go through every row of the project's surface map and mark it **Changes**, **Unchanged because**, or **Unknown**. Follow `references/surface-map.md`. Unknowns become open questions with an owner. A surface you only discover now gets added to the map.

### 7. Check consistency with other work

- **Other PRDs and decisions** that share an object or assumption (user, seat, order, workspace). Read enough to state their actual assumption and flag any conflict.
- **Release coordination.** If a launch checklist or release ticket already covers this area, attach new dependencies there instead of filing free-floating tickets.

### 8. Generate the PRD

```markdown
# [Feature/Initiative Name]

## Objective
What are we building, and why, in one or two lines.

## Goal
The outcome, how it is measured, and how it ties to the roadmap.

## Features
- [ ] [capability] - Size:

## Time Estimate
**Status:** Draft (pending developer confirmation)
**Basis:** No comparable builds yet / Based on [n] comparable builds: [names, estimated vs actual]
**Legend:** S = 1-2 days · M = 3-5 days · L = 1-2 weeks · XL = 2+ weeks (usually split it)
**Total estimate:**

## New Communications
| New state | Human told? | Recipient | Sender | Why |
|---|---|---|---|---|

## Cross-Surface Impact
| Surface | Changes / Unchanged because / Unknown | What changes | Owner |
|---|---|---|---|

## Lifecycle and Collisions
(Full depth only: the grid, collision matrix and any parity matrix from step 5.)

## Dependencies
**Release shape:** one release or staged; what must deploy in what order; data migrations; who coordinates launch.
**Open questions and deferrals:** each with an owner and a destination.

## Documentation
Internal docs, decisions and tickets to link or update. Public docs and site pages are listed under Cross-Surface Impact.

## Release Criteria

### Acceptance Criteria
- [ ] One testable behavior per line.

### Non-Happy-Path / Risks
| Risk | Risk Level | Mitigating Action | Contingent Action |
|---|---|---|---|

---
**Sign-off:** _____________  Date: _______
*(Tickets and build start only after this is filled in.)*
```

**New Communications** is required. For every new state (blocked, cancelled, expired, renewed, failed), say whether a human needs to know, who, and who sends it. Do not pick a sender by analogy to another message; if it is not already settled, make it an open question.

**Time Estimate** helps readers who have not worked with developers. Size by complexity and unknowns, not by guessing days. Always state the Basis. With no comparable builds, say the total is a rough planning range and not a date. Sizes are your proposal until a developer confirms them.

### 9. Publish and review

- If a wiki or doc tool is connected, create the PRD there by default, in the user's template and unsigned. Otherwise provide a file or the text. Update that one copy in place.
- Ask whether a developer has reviewed the estimate. If so, change the status to "Confirmed by [name], [date]".

### 10. Tickets (optional)

Only after sign-off. Route each finding to the lightest home that works: PRD text, then a checklist line on an existing ticket, then a decision-log entry, then a new ticket. A new ticket is justified when the work ships independently, needs a different owner, or blocks something. Show the draft set, including which risk rows feed each ticket's QA checklist, and get a second approval before creating anything. With no tracker connected, hand over the draft for manual entry.

### 11. Close the loop after launch

At launch, or when asked for a retro:
1. List the tickets filed after sign-off, excluding planned ones.
2. For each cause, record the question that would have caught it at kickoff.
3. Record estimated against actual effort per feature.
4. Add any surface that was missed to the surface map.

Keep the results in the user's lessons register (`references/lessons-register.md` is the starting layout). This is what makes the next PRD and its estimate better.

The risk table is a design-time guess. It does not replace an independent QA pass against the built product.
