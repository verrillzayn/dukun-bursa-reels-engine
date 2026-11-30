# Production ticket contract

Ticket = a connected visual/narrative mechanism with one owned TSX entry file. Aim for 10–20 seconds, not a hard limit; preserve continuous shared worlds. Partition the timeline into contiguous half-open global frame ranges [startFrame,endFrame), from zero through the audio-derived duration. Any deliberate transition overlap is documented and handled by Main Agent at integration; it does not change canonical ownership ranges.

Main Agent prepares `tickets.json` once after creative approval. Example (illustrative single-ticket episode):

```json
{
  "durationInFrames": 540,
  "tickets": [{
    "id": "T01", "passages": ["S01", "S02"], "startFrame": 0, "endFrame": 540,
    "objective": "Explain the capital conversion", "references": ["video-002"],
    "assets": ["V01", "N01"], "entryState": "USD capital in focus", "exitState": "IDR balance readable",
    "implementation": "implementation/sequences/T01-Investor.tsx", "dependencies": [],
    "complex": true, "status": "pending", "attempts": 0, "review": null
  }]
}
```

Each designer receives one compact packet: assigned ticket and owned paths; only the relevant narration/word timing and facts; approved visual direction and specific reference/asset paths or ranges; entry/exit states and adjacent context; shared APIs; expected deliverables and review criteria. Do not fork the full parent conversation or attach complete transcripts, materials, history, inventories or queues by default. Fetch only a missing excerpt if needed. A critic receives the objective, relevant timing/reference mechanism, current evidence paths and specific review question, not the designer’s entire packet or logs. It writes its ticket code and optional ticket-local evidence under analysis/tickets/<id>/. Main Agent may provide already prepared shared components but workers must not change them without an explicit subsequent scoped assignment. Local choreography decisions (action/reaction at meaningful narration anchors, framing, scale/depth, timing and handoff) belong in a short ticket evidence note or the review, not a second large spec. Use relative paths.

## Native agents

Use actual native custom agents `motion_designer` and `visual_critic` from .codex/agents. For a capability probe when not yet established in the current session, assign a read-only no-op with an explicit token, wait for actual response, close the thread; repeat for the other role. Use a fresh motion_designer thread for each new ticket, retaining it until that ticket is terminal. Wait for each turn. For independent review, keep the designer idle and spawn a critic, then wait for it; reuse that critic for targeted follow-up review when needed. Send automatic revisions to the existing designer using the harness follow-up/resume action, with only the defect, frame/time and evidence; record the normal retry transition. At most two threads may remain open, but only one worker turn may run at a time. Close both before the next ticket. If an existing thread is lost, recover with a scoped native replacement and record why; if native delegation is unavailable, stop as before. Never silently switch to single-agent production. Main Agent alone owns integration, queue/state writes and user interaction. Do not simulate a subagent, use a generic self-review as a substitute for a required critic, or bypass a missing delegation tool. Model selection inherits local configuration.

## Queue semantics

- pending → in_progress → implemented → accepted / needs_review / pending (retry).
- attempts counts automatic revisions, not initial implementation. Increase once when scheduling each retry, maximum two. A user-directed new revision may explicitly reopen a ticket with a fresh budget.
- accepted means internal criteria were met within documented evidence limits, not human approval or proof of audiovisual sync. An unresolved material defect is needs_review. A dependent ticket may proceed when the needed state is actually available; otherwise mark blocked, recording the reason. Do not falsely accept a ticket to unblock work.
- For routine execution use `python tools/production_step.py start <slug>` (or `--ticket Txx`) to select, validate and persist a pending ticket, returning one packet. A dependency in needs_review requires explicit `--ticket` and `--note` explaining why its actual state is usable. A previous outstanding ticket must be recovered/finished before starting another.
- After actual integration and required checks/review, use `python tools/production_step.py finish <slug> Txx --verdict accepted --note "review result and limits" --evidence analysis/tickets/Txx/...` (repeat evidence option if necessary). `--verdict needs_review` records unresolved defects; `--verdict retry` returns to pending and increments the existing two-attempt budget; resume the same designer after starting that ticket again. Finish batches the implementation/verdict transitions into one validated save. It cannot decide creative acceptance, grant approval, or run visual checks. Keep the existing `episode.py ticket-status` for exceptional/reopen/blocked transitions and recovery. Close threads before starting another ticket.
- Main Agent consumes compact status/progress responses, stores bounded review notes and evidence links, and keeps the queue valid. Use the on-disk queue for targeted reads rather than dumping it on every transition. On resume check actual code/evidence for an interrupted in_progress ticket. Do not redo accepted work absent a changed dependency or user revision.

A placeholder is a labeled plain box, e.g. “PLACEHOLDER — investor artwork”, with intended size/position; do not substitute fabricated evidence. Track the missing asset and where it appears. The user may review motion/layout despite placeholders, but that is not approval of absent artwork.
