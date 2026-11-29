import type {CSSProperties, ReactNode} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
export type CaptionWord = {text: string; startMs: number; endMs: number};
/** Only timing/page logic is shared; rendering and placement belong to the caller. */
export const activeCaptionPage = (words: readonly CaptionWord[], ms: number, pageSize: number) => {
  if (!Number.isInteger(pageSize) || pageSize < 1) throw new Error('pageSize must be a positive integer');
  const index = words.findIndex(w => ms >= w.startMs && ms < w.endMs);
  if (index < 0) return [];
  const start = Math.floor(index / pageSize) * pageSize;
  return words.slice(start, start + pageSize).map((word, offset) => ({word, active: start + offset === index}));
};
export const Captions = ({words, pageSize = 5, style, renderWord}: {
  words: readonly CaptionWord[]; pageSize?: number; style: CSSProperties;
  renderWord: (word: CaptionWord, active: boolean) => ReactNode;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const page = activeCaptionPage(words, frame / fps * 1000, pageSize);
  if (!page.length) return null;
  return <div style={style}>{page.map(({word, active}) => <span key={word.startMs}>{renderWord(word, active)}</span>)}</div>;
};
