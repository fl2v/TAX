import React from 'react';
import { HalftoneWaveBackground } from './HalftoneWaveBackground';

export const NOISE_TEXTURE_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Dark_blue_gradient_shape_noise_texture_486b12c2.jfif`;

interface DarkBlueNoiseBackdropProps {
  variant: 'canvas' | 'dark-card';
  className?: string;
}

/**
 * Compatibility wrapper delegating directly to HalftoneWaveBackground so
 * every dark focal surface and page backdrop uses the crimson-and-ivory theme.
 */
export const DarkBlueNoiseBackdrop: React.FC<DarkBlueNoiseBackdropProps> = ({
  variant,
  className = '',
}) => {
  return (
    <HalftoneWaveBackground
      variant={variant === 'canvas' ? 'canvas' : 'crimson-card'}
      className={className}
    />
  );
};
