# Walking the object through time, actors and neighbours

The failure checklist looks at one screen or call at a time. These find what that misses.

1. **Lifecycle by actor grid.** Rows are the moments in the object's life, from creation to end. Columns are every actor: each kind of user, admin, support, the team, connected systems. Each cell says what that actor sees, what they are told and by whom, and what they can do. An empty cell is a deliberate "nothing" with a reason, or an open question.
2. **Collision matrix.** Every other feature or flow that can act on the same object (cancel, refund, edit, delete, import, plan change, pause, retry): what it does to the object, and what this feature does about it.
3. **Money and authority.** For every movement of money, access or data: who is responsible for it, who can actually carry it out, and does that match earlier decisions? Quote the decision.
4. **Parity matrix.** Only for a second version of something that exists: every behavior, event, notice, doc, alert and label of the first, marked same, different because, or not supported.
5. **Seams.** For every pair of parts this feature builds or touches, name the feature line that connects them and the one end-to-end check for each user outcome. A part with nothing consuming it is a finding.
6. **Deferrals.** Every "not decided", stopgap or "future PRD" gets an owner and a destination. Nothing stays only in prose.
7. **Pre-mortem.** "It is eight weeks after launch and thirty more tickets exist. List the ten most likely." The user rules on each: in this PRD, a checklist line elsewhere, a decision entry, or out with a reason.
