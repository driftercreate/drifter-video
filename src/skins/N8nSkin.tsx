import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Chapter } from '../types';

export const N8nSkin: React.FC<{ chapter: Chapter }> = ({ chapter }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const headerY = interpolate(headerSpring, [0, 1], [-24, 0]);

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#121214',
        backgroundImage: 'radial-gradient(#2c2c34 1.5px, transparent 1.5px)',
        backgroundSize: '28px 28px',
        padding: 72,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#f4f4f5',
      }}
    >
      {/* Top Window Bar */}
      <div
        style={{
          opacity: headerSpring,
          transform: `translateY(${headerY}px)`,
          marginBottom: 40,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 999,
            backgroundColor: '#ff6d5a',
          }}
        />
        <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: 1.5, color: '#a1a1aa' }}>
          DRIFTER · WORKFLOW
        </span>
      </div>

      {/* Chapter Title */}
      <h1
        style={{
          fontSize: 56,
          fontWeight: 800,
          lineHeight: 1.15,
          margin: '0 0 48px 0',
          opacity: headerSpring,
        }}
      >
        {chapter.title}
      </h1>

      {/* Animated Node Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {chapter.lines.map((line, i) => {
          const delay = 14 + i * 20;
          const s = spring({
            frame: frame - delay,
            fps,
            config: { damping: 14, stiffness: 110 },
          });
          const translateX = interpolate(s, [0, 1], [-30, 0]);
          const borderColors = ['#ff6d5a', '#4ade80', '#60a5fa'];

          return (
            <div
              key={i}
              style={{
                opacity: s,
                transform: `translateX(${translateX}px)`,
                backgroundColor: '#1e1e24',
                border: '1px solid #2f2f38',
                borderLeft: `6px solid ${borderColors[i % borderColors.length]}`,
                borderRadius: 16,
                padding: '28px 34px',
                boxShadow: '0 16px 32px rgba(0,0,0,0.35)',
                fontSize: 32,
                fontWeight: 500,
                lineHeight: 1.35,
              }}
            >
              {line}
            </div>
          );
        })}
      </div>

      {/* Code / Note Snippet */}
      {chapter.code_or_note && (
        <div
          style={{
            marginTop: 48,
            padding: '22px 28px',
            backgroundColor: '#09090b',
            border: '1px solid #27272a',
            borderRadius: 12,
            fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            fontSize: 26,
            color: '#d4f542',
            opacity: interpolate(frame, [60, 78], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          {chapter.code_or_note}
        </div>
      )}
    </div>
  );
};