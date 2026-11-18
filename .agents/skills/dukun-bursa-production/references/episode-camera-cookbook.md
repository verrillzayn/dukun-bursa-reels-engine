# Episode-derived camera and transition cookbook

Code-reading study of episode 2, The Fed/Rupiah. These are Markdown examples, not executable components to import. All relevant timing/easing is included locally; using this cookbook needs no source checkout. The user expressed liking transitions/camera movement in the currently active episode; its identity is awaiting confirmation, so these episode-2 patterns are candidates, not blanket approved defaults.

The examples describe 2D layer transforms and focus changes, not a physical camera track. Timing values come from that episode's implementation and narration. Adapt them to the next story and assets. This code study did not add playback verification or export a video.

## Shared interpolation options used by these excerpts

```tsx
import {AbsoluteFill, Easing, Interactive, interpolate, Sequence,
  useCurrentFrame, useVideoConfig} from 'remotion';
import type {ReactNode} from 'react';

const ease = {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  easing: Easing.bezier(0.16, 1, 0.3, 1),
} as const;
const travel = {...ease, easing: Easing.bezier(0.65, 0, 0.35, 1)};
```

The values are reproduced here instead of retaining the episode's original import from another episode. In a new implementation, consult installed Remotion interactivity guidance when exposing inline values for editing.

## Overlap while outgoing recedes and incoming resolves

Origin: episode 2 Opening, WalletQuestion → Inflation. The wallet begins at 12.1 s and remains mounted for 4.3 s; CPI begins at 15.3 s. The overlap is 1.1 s. Outgoing focus starts receding around local 3.1 s, just before CPI arrives. Incoming and outgoing use their own local frame clocks.

```tsx
function OutgoingFocus({children}: {children: ReactNode}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <Interactive.Div name="Outgoing / recede and yield focus" style={{
    position: 'absolute', inset: 0,
    translate: interpolate(frame, [0, 0.8*fps, 3.1*fps, 4.3*fps],
      ['100px 100px', '0px 0px', '0px 0px', '-140px -200px'], travel),
    scale: interpolate(frame, [0, 0.8*fps, 3.1*fps, 4.3*fps],
      [1.15, 1, 1, 0.88], travel),
    filter: `blur(${interpolate(frame, [0, 0.8*fps, 3.1*fps, 4.3*fps],
      [16, 0, 0, 18], travel)}px)`,
    opacity: interpolate(frame, [0, 0.35*fps, 3.3*fps, 4.3*fps],
      [0, 1, 1, 0], ease),
  }}>{children}</Interactive.Div>;
}

function IncomingFocus({children}: {children: ReactNode}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <Interactive.Div name="Incoming / rise and resolve" style={{
    position: 'absolute', inset: 0,
    opacity: interpolate(frame, [0, 0.65*fps, 6.8*fps, 7.5*fps],
      [0, 1, 1, 0], ease),
    translate: interpolate(frame, [0, 1.05*fps, 6.6*fps, 7.5*fps],
      ['80px 500px', '0px 0px', '0px 0px', '-200px -120px'], travel),
    scale: interpolate(frame, [0, 1.05*fps, 6.6*fps, 7.5*fps],
      [1.22, 1, 1, 0.75], travel),
    filter: `blur(${interpolate(frame, [0, 0.9*fps, 6.6*fps, 7.5*fps],
      [18, 0, 0, 18], travel)}px)`,
  }}>{children}</Interactive.Div>;
}

function HandoffExample({outgoingArt, incomingArt}: {
  outgoingArt: ReactNode; incomingArt: ReactNode;
}) {
  const {fps} = useVideoConfig();
  return <AbsoluteFill>
    <Sequence from={Math.round(12.1*fps)} durationInFrames={Math.round(4.3*fps)}>
      <OutgoingFocus>{outgoingArt}</OutgoingFocus>
    </Sequence>
    <Sequence from={Math.round(15.3*fps)} durationInFrames={Math.round(7.5*fps)}>
      <IncomingFocus>{incomingArt}</IncomingFocus>
    </Sequence>
  </AbsoluteFill>;
}
```

Why it matters: incoming information is already establishing while outgoing context yields attention. It is more than a fade between two static layouts. Each artwork still needs its own internal choreography; this container excerpt does not reproduce all wallet, shadow, coin, text or document detail. Author an intentional background and check stacking/transparency during overlap.

Use for a conceptual question leading into supporting evidence. Adapt direction and focal position to the artwork. Keep source numbers sharp during the reading hold; do not blur them simply to repeat the treatment.

## Foreground object crosses near the lens

Origin: episode 2 Continuation, Allocation → Pressure. Allocation starts at 32.25 s and lasts 12.65 s. Pressure starts at 44.55 s, so they overlap for 0.35 s. A dollar coin travels across the foreground, scales up and becomes defocused while attention passes into Pressure.

The following is the original coin's style excerpt, using the same local frame and easing definitions above. Apply it to a relevant foreground asset in the authored shot; it is not a requirement to use a coin.

```tsx
// Inside the outgoing shot, with frame/fps from its own hooks:
const foregroundStyle = {
  position: 'absolute', width: 330, left: 160, top: 730,
  opacity: interpolate(frame, [10.7*fps, 11.1*fps, 12.6*fps], [0, 1, 1], ease),
  translate: interpolate(frame, [10.8*fps, 11.5*fps, 12.65*fps],
    ['-120px 30px', '50px -40px', '1200px 260px'], travel),
  scale: interpolate(frame, [10.8*fps, 12.65*fps], [0.8, 4.2], travel),
  filter: `blur(${interpolate(frame, [11.1*fps, 12.65*fps], [0, 28], ease)}px)`,
};
```

This is a foreground attention cue, not a guaranteed full-screen opaque wipe. Its direction, size and clipping must suit the next shot. Avoid covering a key number or caption while it is being read. Background, hero and foreground should not all move as one group.

## Pull back to establish an explanatory arrangement

Origin: episode 2 Continuation, Allocation. The group starts closer and blurred, pulls back to reveal the allocation arrangement, holds, then makes a smaller push. This excerpt is the explanation-group style, not the whole shot.

```tsx
const explanationStyle = {
  position: 'absolute', inset: 0, transformOrigin: '540px 700px',
  scale: interpolate(frame, [0, 1.3*fps, 7.3*fps, 8.4*fps],
    [1.4, 1, 1, 1.09], travel),
  opacity: interpolate(frame, [0, 0.4*fps, 12.1*fps, 12.65*fps],
    [0, 1, 1, 0], ease),
  filter: `blur(${interpolate(frame, [0, 1.1*fps, 12.05*fps, 12.65*fps],
    [16, 0, 0, 14], travel)}px)`,
};
```

Choose transform origin from the new diagram's focal point. Keep independently timed labels, fund dots and foreground artwork responsive to the explanation; reproducing this scale curve on an otherwise flat poster will not reproduce the complete shot.

## Final push, defocus and fade without touching audio

Origin: episode 2 VisualOutro. Only the final 0.85 s of the visual group is affected. Narration and music are siblings outside that group in the episode root, so the visual exit does not shorten or fade the narration.

```tsx
function VisualExitExample({children}: {children: ReactNode}) {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  return <Interactive.Div name="Outro / visual push into darkness" style={{
    position: 'absolute', inset: 0, transformOrigin: 'center 55%',
    scale: interpolate(frame,
      [durationInFrames-Math.round(0.85*fps), durationInFrames-1], [1, 1.16], travel),
    filter: `blur(${interpolate(frame,
      [durationInFrames-Math.round(0.85*fps), durationInFrames-1], [0, 22], travel)}px)`,
    opacity: interpolate(frame,
      [durationInFrames-Math.round(0.85*fps), durationInFrames-1], [1, 0], travel),
  }}>{children}</Interactive.Div>;
}
```

Use only if the final spoken takeaway still has enough readable hold. This is not a transition into another explanatory scene. Ensure the local composition is longer than the exit interval and has a deliberate background under the fading artwork.

## Local evidence and reuse limits

The bundled [opening contact sheet](../../../../production-memory/episodes/002-fed-rupiah/images/opening-contact.png) and [revision contact sheet](../../../../production-memory/episodes/002-fed-rupiah/images/revision-contact.png) provide selected static evidence. They do not verify the motion curves by themselves. [Episode evidence notes](../../../../production-memory/episodes/002-fed-rupiah/evidence.md) describe the earlier revision and QA scope.

Logical code origins: episode 2 implementation/Opening.tsx, Continuation.tsx and Outro.tsx; interpolation options were read from episode 1 implementation/Editorial.tsx. Those labels are provenance only. This cookbook intentionally removes cross-episode imports and asset dependencies. New scene implementation, playback/reading checks and permissions still follow the production workflow.
