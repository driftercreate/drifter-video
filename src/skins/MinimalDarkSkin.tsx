import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Chapter } from '../types';

export const MinimalDarkSkin: React.FC<{ chapter: Chapter }> = ({ chapter }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 15, stiffness: 130 } });
  const titleScale = interpolate(titleSpring, [0, 1], [0.95, 1]);

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#09090b',
        padding: '96px 80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#fafafa',
      }}
    >
      <div
        style={{
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#a1a1aa',
        }}
      >
        DRIFTER
      </div>

      <div>
        <h1
          style={{
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            margin: '0 0 44px 0',
            opacity: titleSpring,
            transform: `scale(${titleScale})`,
          }}
        >
          {chapter.title}
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {chapter.lines.map((line, i) => {
            const delay = 14 + i * 16;
            const s = spring({
              frame: frame - delay,
              fps,
              config: { damping: 16, stiffness: 120 },
            });

            return (
              <div
                key={i}
                style={{
                  opacity: s,
                  transform: `translateY(${interpolate(s, [0, 1], [18, 0])}px)`,
                  fontSize: 34,
                  fontWeight: 500,
                  color: '#d4d4d8',
                  lineHeight: 1.3,
                }}
              >
                {line}
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          fontSize: 24,
          color: '#71717a',
          fontFamily: 'ui-monospace, SFMono-Regular, monospace',
        }}
      >
        {chapter.code_or_note ?? 'drifter.build'}
      </div>
    </div>
  );
};