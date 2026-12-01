import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      remove?: (widgetId: string) => void;
    };
  }
}

export interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
}

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-script';

/**
 * Returns whether Cloudflare Turnstile verification is required before inquiry submission.
 * - Always required when `VITE_TURNSTILE_SITE_KEY` is configured.
 * - In production builds (`import.meta.env.PROD`), required by default unless
 *   `VITE_ALLOW_DEV_ANTISPAM=true` is explicitly set.
 */
export function isTurnstileRequired(): boolean {
  const hasSiteKey = Boolean(import.meta.env.VITE_TURNSTILE_SITE_KEY);
  if (hasSiteKey) return true;
  return Boolean(import.meta.env.PROD && import.meta.env.VITE_ALLOW_DEV_ANTISPAM !== 'true');
}

export function isTurnstileConfigured(): boolean {
  return Boolean(import.meta.env.VITE_TURNSTILE_SITE_KEY);
}

/**
 * Cloudflare Turnstile verification widget.
 * Enforces explicit anti-spam configuration in production while preserving clean local dev mode.
 */
export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({ onVerify, onExpire }) => {
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!siteKey || !containerRef.current) return;

    const renderWidget = () => {
      if (!window.turnstile || !containerRef.current || widgetIdRef.current) return;
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: 'dark',
        callback: (token) => onVerify(token),
        'expired-callback': () => {
          onVerify('');
          onExpire?.();
        },
        'error-callback': () => {
          onVerify('');
          onExpire?.();
        },
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      let script = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = TURNSTILE_SCRIPT_ID;
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener('load', renderWidget);
      return () => {
        script?.removeEventListener('load', renderWidget);
        if (widgetIdRef.current && window.turnstile?.remove) {
          window.turnstile.remove(widgetIdRef.current);
          widgetIdRef.current = null;
        }
      };
    }

    return () => {
      if (widgetIdRef.current && window.turnstile?.remove) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, onVerify, onExpire]);

  if (!siteKey) {
    if (isTurnstileRequired()) {
      return (
        <div
          role="alert"
          className="text-center text-xs font-mono text-amber-300/90 bg-amber-500/10 border border-amber-400/25 rounded-xl px-4 py-2.5"
        >
          Anti-spam verification is required in production. Configure VITE_TURNSTILE_SITE_KEY or email psycodestech@gmail.com directly.
        </div>
      );
    }
    return null;
  }

  return <div ref={containerRef} className="flex justify-center pt-2" />;
};
