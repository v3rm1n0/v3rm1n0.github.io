import * as stylex from '@stylexjs/stylex';
import {IconButton} from '@astryxdesign/core/IconButton';
import {type Mode, nextMode} from '../theme';
import {ThemeModeIcon} from './icons';

const LABELS: Record<Mode, string> = {
  system: 'Switch to light theme',
  light: 'Switch to dark theme',
  dark: 'Switch to system theme',
};

const styles = stylex.create({
  button: {
    flexShrink: 0,
    // Astryx's own focus ring follows the button variant; the brief asks for
    // the accent specifically, so override it here rather than theme-wide.
    outlineColor: 'var(--color-accent)',
    outlineOffset: '3px',
  },
  glyph: {
    fontSize: '1rem',
    lineHeight: 1,
    color: 'var(--color-accent-alt)',
  },
});

export interface ThemeToggleProps {
  mode: Mode;
  onChange: (mode: Mode) => void;
}

export function ThemeToggle({mode, onChange}: ThemeToggleProps) {
  return (
    <IconButton
      data-theme-toggle=""
      label={LABELS[mode]}
      variant="ghost"
      size="sm"
      xstyle={styles.button}
      icon={
        <span {...stylex.props(styles.glyph)}>
          <ThemeModeIcon mode={mode} />
        </span>
      }
      onClick={() => onChange(nextMode(mode))}
    />
  );
}
