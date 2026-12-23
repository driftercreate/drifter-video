import React from 'react';
import { Composition } from 'remotion';
import { DrifterVideo } from './DrifterVideo';
import { DrifterVideoProps } from './types';

const FPS = 30;

const defaultShortProps: DrifterVideoProps = {
  mode: 'short',
  video_format: 'silent_tutorial',
  ui_style: 'notion',
  hook: 'Stop connecting uncleaned prompts to your CRM',
  cta: 'Save this for your next workflow build.',
  chapters: [
    {
      id: 'ch_01',
      title: 'Add a Guardrail Before AI',
      duration_sec: 5,
      ui_style: 'minimal_dark',
      lines: [
        'Filter blank inputs before the LLM node',
        'Strip dashes and lock Drifter naming',
        'Route edge cases to Discord approval',
      ],
      code_or_note: 'if (!input.caption) return [];',
    },
  ],
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DrifterShort"
      component={DrifterVideo}
      width={1080}
      height={1350}
      fps={FPS}
      durationInFrames={150}
      defaultProps={defaultShortProps}
      calculateMetadata={({ props }) => {
        const totalSec = props.chapters.reduce(
          (sum, c) => sum + (c.duration_sec || 5),
          0
        );
        return {
          durationInFrames: Math.max(30, Math.round(totalSec * FPS)),
        };
      }}
    />
  );
};