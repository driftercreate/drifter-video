export type UiStyle =
  | 'notion'
  | 'slack'
  | 'chatgpt'
  | 'google_ads'
  | 'n8n'
  | 'terminal'
  | 'minimal_dark';

export type VideoFormat = 'silent_tutorial' | 'before_after' | 'kinetic_text';

export interface Chapter {
  id: string;
  title: string;
  duration_sec: number;
  ui_style: UiStyle;
  lines: string[];
  code_or_note?: string;
}

export interface DrifterVideoProps {
  mode: 'short' | 'tutorial_30m';
  video_format: VideoFormat;
  ui_style: UiStyle;
  hook: string;
  cta: string;
  chapters: Chapter[];
}