import type { CSSProperties } from 'react';
import { largest, type Photo as PhotoData } from './content';

const point = (p?: [number, number]) => (p ? p[0] + '% ' + p[1] + '%' : undefined);

export function Photo({
  photo,
  hero = false,
  card = false,
}: {
  photo: PhotoData;
  hero?: boolean;
  card?: boolean;
}) {
  const focus = point(photo.focus);
  const mobile = point(photo.focusMobile);
  return (
    <img
      alt={photo.alt}
      src={largest(photo)}
      loading={card ? 'lazy' : 'eager'}
      srcSet={photo.files.map(([width, file]) => file + ' ' + width + 'w').join(', ')}
      sizes={
        card
          ? '(min-width: 900px) 32vw, (min-width: 640px) 50vw, 100vw'
          : hero
            ? '100vw'
            : '(min-width: 900px) 60vw, 100vw'
      }
      style={
        focus || mobile
          ? ({ ...(focus && { '--focus': focus }), ...(mobile && { '--focus-m': mobile }) } as CSSProperties)
          : undefined
      }
    />
  );
}
