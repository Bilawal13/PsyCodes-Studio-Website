import React, { useEffect, useRef } from 'react';

export interface ViewportVideoProps
  extends Omit<React.VideoHTMLAttributes<HTMLVideoElement>, 'autoPlay' | 'muted' | 'loop' | 'playsInline'> {
  src: string;
  type?: string;
  rootMargin?: string;
}

/**
 * ViewportVideo - Performance-optimized ambient looping video.
 * - Automatically plays only when approaching or inside the viewport (IntersectionObserver).
 * - Immediately pauses when scrolled off-screen or when the browser tab is hidden.
 * - Uses preload="metadata" to avoid blocking initial page load.
 * - Respects prefers-reduced-motion and promotes to a dedicated GPU compositor layer.
 */
export const ViewportVideo: React.FC<ViewportVideoProps> = ({
  src,
  type,
  rootMargin = '250px 0px',
  className = '',
  style,
  preload = 'metadata',
  ...rest
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    let isInView = false;

    const syncPlayback = () => {
      if (!video) return;
      if (isInView && !document.hidden) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay may be blocked by browser policy; fail silently
          });
        }
      } else {
        if (!video.paused) {
          video.pause();
        }
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isInView = entry.isIntersecting;
              syncPlayback();
            },
            { rootMargin, threshold: 0.01 }
          )
        : null;

    if (observer) {
      observer.observe(video);
    } else {
      isInView = true;
      syncPlayback();
    }

    document.addEventListener('visibilitychange', syncPlayback);

    return () => {
      if (observer) observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [src, rootMargin]);

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      preload={preload}
      disablePictureInPicture
      disableRemotePlayback
      className={className}
      style={{
        transform: 'translate3d(0, 0, 0)',
        backfaceVisibility: 'hidden',
        ...style,
      }}
      {...rest}
    >
      <source src={src} type={type} />
    </video>
  );
};

export default ViewportVideo;
