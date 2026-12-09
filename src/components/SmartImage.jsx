import { useState } from 'react';
import { normalizeAssetPath } from '../utils/assets';

/**
 * <img> that cleans its path and falls back to a neutral placeholder
 * when the file is missing, without touching the DOM manually.
 */
export default function SmartImage({ src, alt, className, fallbackText = 'No image', ...rest }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const cleanSrc = normalizeAssetPath(src);

  if (!cleanSrc || failedSrc === cleanSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={className}
        style={{
          display: 'grid',
          placeItems: 'center',
          width: '100%',
          height: '100%',
          minHeight: 120,
          background: 'linear-gradient(135deg,#EDF6FF,#DDE6F5)',
          color: '#94A3B8',
          fontSize: 14,
        }}
      >
        {fallbackText}
      </div>
    );
  }

  return (
    <img
      src={cleanSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailedSrc(cleanSrc)}
      {...rest}
    />
  );
}
