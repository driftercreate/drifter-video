import React from 'react';
import { AbsoluteFill, Series, useVideoConfig } from 'remotion';
import { Chapter, DrifterVideoProps } from './types';
import { N8nSkin } from './skins/N8nSkin';
import { NotionSkin } from './skins/NotionSkin';
import { MinimalDarkSkin } from './skins/MinimalDarkSkin';

const renderSkin = (chapter: Chapter) => {
  switch (chapter.ui_style) {
    case 'notion':
      return <NotionSkin chapter={chapter} />;
    case 'minimal_dark':
      return <MinimalDarkSkin chapter={chapter} />;
    case 'n8n':
    default:
      return <N8nSkin chapter={chapter} />;
  }
};

export const DrifterVideo: React.FC<DrifterVideoProps> = ({ chapters }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#09090b' }}>
      <Series>
        {chapters.map((chapter) => (
          <Series.Sequence
            key={chapter.id}
            durationInFrames={Math.max(30, Math.round((chapter.duration_sec || 5) * fps))}
          >
            {renderSkin(chapter)}
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};