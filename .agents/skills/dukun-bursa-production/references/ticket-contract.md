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

Each worker receives only: assigned ticket and file paths; relevant narration/word timing, facts, chosen visual direction and actual reference/asset pointers; entry/exit states and adjacent context; shared APIs; expected deliverables and review criteria. It writes its ticket code and optional ticket-local evidence under analysis/tickets/<id>/. Main Agent may provide already prepared shared components but workers must not change them without an explicit subsequent scoped assignment. Local choreography decisions (action/reaction at meaningful narration anchors, framing, scale/depth, timing and handoff) belong in a short ticket evidence note or the review, not a second large spec. Use relative paths.

## Native agents

Use actual native custom agents `motion_designer` and `visual_critic` from .codex/agents. For capability probe, assign a read-only no-op with an explicit token, wait for actual response, close the thread; repeat for the other role. Use a new worker for each ticket and each automatic revision; wait and close before the next spawn. Main Agent alone owns integration, queue/state writes and user interaction. Do not simulate a subagent, use a generic self-review as a substitute for a required critic, or bypass a missing delegation tool. Model selection inherits local configuration.

## Queue semantics

- pending → in_progress → implemented → accepted / needs_review / pending (retry).
- attempts counts automatic revisions, not initial implementation. Increase once when scheduling each retry, maximum two. A user-directed new revision may explicitly reopen a ticket with a fresh budget.
- accepted means internal criteria were met within documented evidence limits, not human approval or proof of audiovisual sync. An unresolved material defect is needs_review. A dependent ticket may proceed when the needed state is actually available; otherwise mark blocked, recording the reason. Do not falsely accept a ticket to unblock work.
- Main Agent uses `ticket-status` for updates, stores bounded review notes and evidence links, and keeps the queue valid. On resume check actual code/evidence for an interrupted in_progress ticket. Do not redo accepted work absent a changed dependency or user revision.

A placeholder is a labeled plain box, e.g. “PLACEHOLDER — investor artwork”, with intended size/position; do not substitute fabricated evidence. Track the missing asset and where it appears. The user may review motion/layout despite placeholders, but that is not approval of absent artwork.
