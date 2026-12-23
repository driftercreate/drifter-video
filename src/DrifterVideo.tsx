import React from 'react';
import { AbsoluteFill, Series, useVideoConfig } from 'remotion';
import { DrifterVideoProps } from './types';
import { N8nSkin } from './skins/N8nSkin';

export const DrifterVideo: React.FC<DrifterVideoProps> = ({ chapters }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#121214' }}>
      <Series>
        {chapters.map((chapter) => (
          <Series.Sequence
            key={chapter.id}
            durationInFrames={Math.max(30, Math.round((chapter.duration_sec || 5) * fps))}
          >
            <N8nSkin chapter={chapter} />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};