---
name: cinematic-camera
description: Plan and implement connected camera movement, spatial relationships and attention handoffs when a Dukun Bursa scene benefits from them.
---

# Cinematic camera

Follow [Dukun Bursa production](../dukun-bursa-production/SKILL.md) for episode context, assets, phases and approvals. Use its known format and surface choices. This guide adds a camera technique, not mandatory travel in every shot, another intake or a reference/render gate.

## Plan the framing journey

During storyboard design, choose the starting crop, the viewer's focal subject, how scale/focus/position change, and where the shot lands. A shared world is useful for cause, comparison and scale. A camera can also create emphasis, discovery or a dramatic handoff. Static shots are available, but repeated stationary title/body arrangements are not a default for the series.

Inspect the relevant source passage, using existing breakdowns to locate it. Decide which spatial and timing mechanism to adapt; do not reduce the reference to a palette or add one slow pan to claim its camera language. Foreground occlusion, purposeful zoom/pullback, focus transfer, perspective and object-led match cuts are useful options. Choose a few that serve this passage rather than a fixed sequence of all of them.

Design camera motion with object choreography. A rapid reframe can land into a calm reading hold while the foreground finishes its motion; a focus change can reveal an already-present object instead of sliding a new label in. Fit speed and acceleration to distance, object weight and narration. Do not give every movement the same curve or stretch it across an entire sentence by default.

For concrete overlap, foreground sweep and pullback examples, consult the [episode camera study](../dukun-bursa-production/references/episode-camera-cookbook.md). Their original timing and approval scope are not universal defaults.

## Camera rig

Use one shared keyframe timeline for focal point and zoom:

```tsx
// One coordinated travel example; choose a different profile for other actions.
const cameraEase = Easing.bezier(0.76, 0, 0.24, 1);
const KEY_T = [0, 46, 62, 78, 96, 132, 174, TOTAL_FRAMES];

const fx = interpolate(frame, KEY_T, [/* focal x */], {
  easing: cameraEase,
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
const fy = interpolate(frame, KEY_T, [/* focal y */], {
  easing: cameraEase,
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
const z = interpolate(frame, KEY_T, [/* zoom */], {
  easing: cameraEase,
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});

<AbsoluteFill style={{backgroundColor: BG}}>
  <div
    style={{
      position: 'absolute',
      transform: `translate(${VIEW_W / 2 - fx}px, ${VIEW_H / 2 - fy}px) scale(${z})`,
      transformOrigin: `${fx}px ${fy}px`,
    }}
  >
    {/* Entire scene in world coordinates */}
  </div>
</AbsoluteFill>
```

Choose world size, key times and speed profiles from the shot. For a multi-stage journey, give acceleration, arrival and any later travel their appropriate curves rather than reusing this one across every segment. Repeated key values provide a reading hold. Keep camera, connectors and objects in one coordinate system. The snippet illustrates the mechanism, not the episode design.

## Choreography choices

A close action, wider context, travel and payoff can form a useful sequence; choose the order and rhythm for the story. Actions may develop during holds or travel if they remain readable. Important objects react to prior changes, rather than all waiting for their own entrance. Camera motion must not hide weak objects or replace their choreography.

Check connector endpoints and text clearance before, during and after travel. Use a stable reading destination when the information needs it.

## Verification

Apply [production verification](../dukun-bursa-production/references/verification.md), paying attention to empty travel, crop, focus, connector collisions and reading time at destinations.

Use useCurrentFrame, spring and interpolate rather than CSS animation. Interpolation input ranges must increase strictly. Avoid unnecessarily huge worlds or expensive full-frame blur layers. Tabular numerals help aligned changing data, but never invent ticking factual values.
