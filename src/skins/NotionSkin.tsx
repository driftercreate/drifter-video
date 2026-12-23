import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Chapter } from '../types';

export const NotionSkin: React.FC<{ chapter: Chapter }> = ({ chapter }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const headerY = interpolate(headerSpring, [0, 1], [-18, 0]);

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#fafaf9',
        padding: '84px 76px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#18181b',
      }}
    >
      {/* Breadcrumb */}
      <div
        style={{
          opacity: headerSpring,
          transform: `translateY(${headerY}px)`,
          fontSize: 22,
          fontWeight: 500,
          color: '#71717a',
          marginBottom: 24,
          display: 'flex',
          gap: 10,
        }}
      >
        <span>Drifter</span>
        <span>/</span>
        <span>Playbooks</span>
        <span>/</span>
        <span style={{ color: '#27272a' }}>{chapter.id}</span>
      </div>

      {/* Page Title */}
      <h1
        style={{
          fontSize: 58,
          fontWeight: 800,
          lineHeight: 1.12,
          letterSpacing: '-0.02em',
          margin: '0 0 44px 0',
          opacity: headerSpring,
        }}
      >
        {chapter.title}
      </h1>

      {/* Toggle-Style Blocks */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        {chapter.lines.map((line, i) => {
          const delay = 12 + i * 18;
          const s = spring({
            frame: frame - delay,
            fps,
            config: { damping: 16, stiffness: 115 },
          });
          const translateY = interpolate(s, [0, 1], [16, 0]);

          return (
            <div
              key={i}
              style={{
                opacity: s,
                transform: `translateY(${translateY}px)`,
                backgroundColor: '#ffffff',
                border: '1px solid #e4e4e7',
                borderRadius: 14,
                padding: '26px 30px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 18,
                fontSize: 31,
                lineHeight: 1.35,
                boxShadow: '0 4px 16px rgba(24, 24, 27, 0.04)',
              }}
            >
              <span style={{ color: '#71717a', fontWeight: 700 }}>▸</span>
              <span>{line}</span>
            </div>
          );
        })}
      </div>

      {/* Callout Note */}
      {chapter.code_or_note && (
        <div
          style={{
            marginTop: 44,
            padding: '24px 28px',
            backgroundColor: '#f4f4f5',
            borderLeft: '5px solid #18181b',
            borderRadius: 10,
            fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            fontSize: 25,
            color: '#18181b',
            opacity: interpolate(frame, [56, 74], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          {chapter.code_or_note}
        </div>
      )}
    </div>
  );
};