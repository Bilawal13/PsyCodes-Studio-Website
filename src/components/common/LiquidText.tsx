import React, { useRef, useEffect, useState, Component, ErrorInfo, ReactNode } from 'react';
import * as THREE from 'three';

export interface LiquidTextProps {
  /** The text string to render in liquid glass typography (supports \n or /n for line breaks) */
  text?: string;
  /** Custom CSS classes for the outer container */
  className?: string;
  /** Alignment of text: 'left' | 'center' | 'right' | 'justify' (defaults to 'center') */
  align?: 'left' | 'center' | 'right' | 'justify';
  /** Color palette customization matching the purple liquid glass brief */
  colors?: {
    primary?: string; // Royal Purple default: #7957D5
    secondary?: string; // Deep Violet default: #5425A8
    highlights?: string; // Lavender default: #C7A7FF
    reflections?: string; // Soft White default: #FFFFFF
    accent?: string; // Subtle Magenta default: #D76BFF
  };
  /** Responsive height or aspect ratio hint */
  height?: number | string;
}

const toColor = (hex: string) => new THREE.Color(hex);

/**
 * LiquidTextErrorBoundary - Guarantees that any unexpected WebGL/Three.js context error
 * NEVER crashes the page, seamlessly falling back to high-fidelity SVG/CSS typography.
 */
class LiquidTextErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('LiquidText WebGL initialization exception caught safely:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * LiquidTextInner - Core 3D Liquid-Glass WebGL Canvas Engine.
 *
 * Sculpted from three-dimensional, translucent purple liquid glass with:
 * - Multiline text rendering support (\n or /n) with customizable alignment
 * - Dynamic canvas creation (resilient against React StrictMode re-mounting)
 * - Thick, rounded dimensional geometry generated via normal-mapped distance fields
 * - Organic liquid distortion and surface ripple waves
 * - Snell's law refraction with subtle chromatic dispersion (magenta/cyan)
 * - Fresnel rim lighting and glossy moving specular highlights
 * - Interactive cursor-following ripple disturbance with smooth decay
 * - Automatic pause via IntersectionObserver when scrolled off-screen
 */
// Robust helper to parse and capitalize multiline strings supporting '\n', '\\n', '/n', and '//n'
const parseTextLines = (raw: string): string[] => {
  if (!raw) return ['MEET', 'PSY'];
  return raw
    .split(/\s*(?:\/n|\\n|\r?\n)\s*/gi)
    .map((l) => l.trim().toUpperCase())
    .filter(Boolean);
};

const LiquidTextInner: React.FC<LiquidTextProps> = ({
  text = 'MEET\nPSY',
  className = '',
  align = 'center',
  colors = {},
  height = '280px',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  // Active color palette
  const primaryHex = colors.primary || '#7957D5';
  const secondaryHex = colors.secondary || '#5425A8';
  const highlightsHex = colors.highlights || '#C7A7FF';
  const reflectionsHex = colors.reflections || '#FFFFFF';
  const accentHex = colors.accent || '#D76BFF';

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let quad: THREE.Mesh | null = null;
    let geometry: THREE.PlaneGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let textTexture: THREE.CanvasTexture | null = null;
    let canvas: HTMLCanvasElement | null = null;
    let animationFrameId: number = 0;
    let observer: IntersectionObserver | null = null;

    try {
      // 1. Create a fresh canvas element dynamically for this mount cycle.
      const lines = parseTextLines(text);
      const isMultiLine = lines.length > 1;

      canvas = document.createElement('canvas');
      canvas.className = 'w-full h-full object-contain pointer-events-auto block';
      canvas.setAttribute('aria-label', lines.join(' '));
      canvas.setAttribute('role', 'img');
      mount.appendChild(canvas);

      // 2. Generate High-Resolution Multiline Text Heightmap Canvas
      const textCanvas = document.createElement('canvas');
      const textCtx = textCanvas.getContext('2d', { willReadFrequently: true });
      if (!textCtx) throw new Error('2D context not available');

      const TEXT_W = isMultiLine ? 1600 : 2048;
      const TEXT_H = isMultiLine ? 1400 : 600;
      textCanvas.width = TEXT_W;
      textCanvas.height = TEXT_H;

      textCtx.clearRect(0, 0, TEXT_W, TEXT_H);
      textCtx.textBaseline = 'middle';

      const isJustified = align === 'justify';
      const startX = 70;
      const endX = TEXT_W - 70;
      const targetWidth = endX - startX;

      // Sizing calculation for single or multi-line text: maximum impact
      let fontSize = isMultiLine
        ? Math.floor(Math.min(TEXT_H / (lines.length * 1.15), TEXT_W / 2.65))
        : Math.floor(TEXT_H * 0.52);

      textCtx.font = `900 ${fontSize}px "Space Grotesk", "Syne", "Montserrat", system-ui, sans-serif`;

      // If justified, ensure the longest word's raw character widths don't exceed targetWidth
      if (isJustified) {
        let maxLineWidth = 0;
        lines.forEach((line) => {
          const chars = Array.from(line);
          const w = chars.reduce((sum, ch) => sum + textCtx.measureText(ch).width, 0);
          if (w > maxLineWidth) maxLineWidth = w;
        });

        if (maxLineWidth > targetWidth * 0.92) {
          fontSize = Math.floor(fontSize * ((targetWidth * 0.92) / maxLineWidth));
          textCtx.font = `900 ${fontSize}px "Space Grotesk", "Syne", "Montserrat", system-ui, sans-serif`;
        }
      }

      const lineHeight = fontSize * 1.08;
      const totalHeight = (lines.length - 1) * lineHeight;
      const startY = (TEXT_H - totalHeight) / 2;

      let x = TEXT_W / 2;
      if (align === 'left') x = 50;
      else if (align === 'right') x = TEXT_W - 50;

      // Helper function to draw text (supporting character-spaced full justification)
      const renderPass = () => {
        lines.forEach((line, idx) => {
          const y = startY + idx * lineHeight;
          if (isJustified) {
            const chars = Array.from(line);
            textCtx.textAlign = 'left';
            if (chars.length <= 1) {
              textCtx.fillText(line, startX, y);
            } else {
              const charWidths = chars.map((ch) => textCtx.measureText(ch).width);
              const sumChars = charWidths.reduce((a, b) => a + b, 0);
              const extraSpace = Math.max(0, targetWidth - sumChars);
              const spacing = extraSpace / (chars.length - 1);

              let curX = startX;
              chars.forEach((ch, cIdx) => {
                textCtx.fillText(ch, curX, y);
                curX += charWidths[cIdx] + spacing;
              });
            }
          } else {
            textCtx.textAlign = align;
            textCtx.fillText(line, x, y);
          }
        });
      };

      // Pass 1: Soft expansion blur layer for thick rounded glass dome profile
      textCtx.shadowColor = 'rgba(255, 255, 255, 0.9)';
      textCtx.shadowBlur = 38;
      textCtx.fillStyle = '#FFFFFF';
      renderPass();

      // Pass 2: Crisp core geometry
      textCtx.shadowBlur = 0;
      renderPass();

      textTexture = new THREE.CanvasTexture(textCanvas);
      textTexture.minFilter = THREE.LinearFilter;
      textTexture.magFilter = THREE.LinearFilter;
      textTexture.generateMipmaps = false;

      // 3. Three.js Scene Setup
      const width = Math.max(10, mount.clientWidth || 800);
      const heightPx = Math.max(10, mount.clientHeight || 280);

      scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        stencil: false,
      });

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, heightPx, false);

      // 4. GLSL Liquid Glass Custom Shader Material
      const uniforms = {
        u_time: { value: 0 },
        u_resolution: { value: new THREE.Vector2(width * pixelRatio, heightPx * pixelRatio) },
        u_texel_size: { value: new THREE.Vector2(1.0 / TEXT_W, 1.0 / TEXT_H) },
        u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
        u_mouse_velocity: { value: 0.0 },
        u_text_texture: { value: textTexture },
        u_color_primary: { value: toColor(primaryHex) },
        u_color_secondary: { value: toColor(secondaryHex) },
        u_color_highlights: { value: toColor(highlightsHex) },
        u_color_reflections: { value: toColor(reflectionsHex) },
        u_color_accent: { value: toColor(accentHex) },
      };

      const vertexShader = `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `;

      const fragmentShader = `
        precision highp float;
        varying vec2 vUv;

        uniform float u_time;
        uniform vec2 u_resolution;
        uniform vec2 u_texel_size;
        uniform vec2 u_mouse;
        uniform float u_mouse_velocity;
        uniform sampler2D u_text_texture;

        uniform vec3 u_color_primary;
        uniform vec3 u_color_secondary;
        uniform vec3 u_color_highlights;
        uniform vec3 u_color_reflections;
        uniform vec3 u_color_accent;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float smoothNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        void main() {
          float t = u_time * 0.85;
          vec2 flowCoords = vUv * 6.5;
          float n1 = smoothNoise(flowCoords + vec2(t * 0.4, t * 0.3));
          float n2 = smoothNoise(flowCoords * 1.5 - vec2(t * 0.5, -t * 0.2));

          vec2 liquidDisplacement = vec2(
            sin(vUv.y * 12.0 + t * 1.4) * 0.007 + (n1 - 0.5) * 0.012,
            cos(vUv.x * 10.0 + t * 1.2) * 0.006 + (n2 - 0.5) * 0.010
          );

          vec2 mouseDiff = vUv - u_mouse;
          float mouseDist = length(mouseDiff);
          float rippleRadius = 0.35;
          float rippleStrength = smoothstep(rippleRadius, 0.0, mouseDist) * u_mouse_velocity;
          float rippleWave = sin(mouseDist * 32.0 - u_time * 5.0) * rippleStrength * 0.018;
          vec2 mouseRipple = normalize(mouseDiff + 0.0001) * rippleWave;

          vec2 sampleUv = vUv + liquidDisplacement + mouseRipple;
          vec4 texSample = texture2D(u_text_texture, sampleUv);
          float alphaMask = texSample.a;

          if (alphaMask < 0.01) {
            discard;
          }

          vec2 texel = u_texel_size * 3.5;
          float hL = texture2D(u_text_texture, sampleUv - vec2(texel.x, 0.0)).a;
          float hR = texture2D(u_text_texture, sampleUv + vec2(texel.x, 0.0)).a;
          float hD = texture2D(u_text_texture, sampleUv - vec2(0.0, texel.y)).a;
          float hU = texture2D(u_text_texture, sampleUv + vec2(0.0, texel.y)).a;

          vec3 normal = normalize(vec3(
            (hL - hR) * 3.8,
            (hD - hU) * 3.8,
            0.85
          ));

          normal.x += sin(vUv.y * 30.0 + t * 2.0) * 0.06 * alphaMask;
          normal.y += cos(vUv.x * 25.0 + t * 1.8) * 0.06 * alphaMask;
          normal = normalize(normal);

          vec3 viewDir = vec3(0.0, 0.0, 1.0);
          float NdotV = max(0.0, dot(normal, viewDir));
          float fresnel = pow(1.0 - NdotV, 2.8);

          vec2 refrRed   = sampleUv - normal.xy * 0.038;
          vec2 refrGreen = sampleUv - normal.xy * 0.028;
          vec2 refrBlue  = sampleUv - normal.xy * 0.018;

          float rSample = texture2D(u_text_texture, refrRed).a;
          float gSample = texture2D(u_text_texture, refrGreen).a;
          float bSample = texture2D(u_text_texture, refrBlue).a;

          float thickness = alphaMask;
          vec3 internalColor = mix(u_color_primary, u_color_secondary, thickness * 0.65);
          internalColor = mix(internalColor, u_color_accent, (1.0 - thickness) * 0.45);

          vec3 light1 = normalize(vec3(-0.45, 0.65, 0.95));
          vec3 half1 = normalize(light1 + viewDir);
          float spec1 = pow(max(0.0, dot(normal, half1)), 48.0);
          float diffuse1 = max(0.0, dot(normal, light1)) * 0.35;

          float sweepAngle = u_time * 0.6;
          vec3 light2 = normalize(vec3(cos(sweepAngle) * 0.8, sin(sweepAngle * 0.7) * 0.4 + 0.3, 0.85));
          vec3 half2 = normalize(light2 + viewDir);
          float spec2 = pow(max(0.0, dot(normal, half2)), 32.0);

          vec3 light3 = normalize(vec3(0.3, -0.7, 0.5));
          float fill = max(0.0, dot(normal, light3)) * 0.2;

          vec3 dispersionColor = vec3(rSample, gSample, bSample) * u_color_accent * 0.35;

          vec3 finalColor = internalColor * (0.7 + diffuse1 + fill);
          finalColor += dispersionColor;
          finalColor = mix(finalColor, u_color_highlights, fresnel * 0.75);
          finalColor += u_color_reflections * (spec1 * 1.25 + spec2 * 0.6);

          float edgeAlpha = smoothstep(0.05, 0.25, alphaMask);

          gl_FragColor = vec4(finalColor, edgeAlpha * 0.96);
        }
      `;

      material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms,
        transparent: true,
        depthWrite: false,
      });

      geometry = new THREE.PlaneGeometry(2, 2);
      quad = new THREE.Mesh(geometry, material);
      scene.add(quad);

      // Mouse & Pointer handlers
      let targetMouseX = 0.5;
      let targetMouseY = 0.5;
      let currentMouseX = 0.5;
      let currentMouseY = 0.5;
      let mouseVelocity = 0.0;
      let lastEventTime = performance.now();

      const handlePointerMove = (clientX: number, clientY: number) => {
        if (!mount) return;
        const rect = mount.getBoundingClientRect();
        const x = (clientX - rect.left) / rect.width;
        const y = 1.0 - (clientY - rect.top) / rect.height;
        
        const now = performance.now();
        const dt = Math.max(0.001, (now - lastEventTime) / 1000);
        lastEventTime = now;

        const dist = Math.hypot(x - targetMouseX, y - targetMouseY);
        mouseVelocity = Math.min(1.0, mouseVelocity + (dist / dt) * 0.05);

        targetMouseX = Math.max(0, Math.min(1, x));
        targetMouseY = Math.max(0, Math.min(1, y));
      };

      const onMouseMove = (e: MouseEvent) => handlePointerMove(e.clientX, e.clientY);
      const onTouchMove = (e: TouchEvent) => {
        if (e.touches.length > 0) handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      };

      window.addEventListener('mousemove', onMouseMove, { passive: true });
      mount.addEventListener('touchmove', onTouchMove, { passive: true });

      const handleResize = () => {
        if (!mount || !renderer) return;
        const w = Math.max(10, mount.clientWidth || 800);
        const h = Math.max(10, mount.clientHeight || 280);
        const pr = Math.min(window.devicePixelRatio || 1, 2);
        renderer.setPixelRatio(pr);
        renderer.setSize(w, h, false);
        uniforms.u_resolution.value.set(w * pr, h * pr);
      };

      window.addEventListener('resize', handleResize);

      let isVisible = true;
      const startTime = performance.now();

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
          });
        },
        { threshold: 0.05 }
      );
      observer.observe(mount);

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        if (!isVisible || !renderer || !scene) return;

        const elapsed = (performance.now() - startTime) / 1000;
        uniforms.u_time.value = elapsed;

        currentMouseX += (targetMouseX - currentMouseX) * 0.08;
        currentMouseY += (targetMouseY - currentMouseY) * 0.08;
        mouseVelocity *= 0.94;

        uniforms.u_mouse.value.set(currentMouseX, currentMouseY);
        uniforms.u_mouse_velocity.value = mouseVelocity;

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        if (observer) observer.disconnect();
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('mousemove', onMouseMove);
        mount.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('resize', handleResize);

        if (scene && quad) scene.remove(quad);
        if (geometry) geometry.dispose();
        if (material) material.dispose();
        if (textTexture) textTexture.dispose();
        if (renderer) renderer.dispose();
        if (canvas && mount.contains(canvas)) mount.removeChild(canvas);
      };
    } catch (err) {
      console.warn('LiquidText WebGL not supported on this environment, falling back:', err);
      setWebglSupported(false);
      if (canvas && mount && mount.contains(canvas)) {
        mount.removeChild(canvas);
      }
    }
  }, [text, align, primaryHex, secondaryHex, highlightsHex, reflectionsHex, accentHex]);

  if (!webglSupported) {
    const lines = parseTextLines(text);
    const isJustified = align === 'justify';
    return (
      <div className={`relative w-full flex flex-col items-center justify-center select-none ${className}`} style={{ height }}>
        {lines.map((line, i) => (
          <h2
            key={i}
            className={`font-display text-6xl sm:text-8xl lg:text-9xl font-black uppercase ${isJustified ? 'tracking-[0.22em] text-center w-full' : 'tracking-tight'} bg-gradient-to-r from-purple-400 via-fuchsia-300 to-purple-200 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(168,85,247,0.4)]`}
          >
            {line}
          </h2>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={`relative w-full flex ${align === 'left' || align === 'justify' ? 'justify-start' : align === 'right' ? 'justify-end' : 'justify-center'} items-center select-none overflow-hidden ${className}`}
      style={{ height, minHeight: typeof height === 'number' ? `${height}px` : height }}
    />
  );
};

export const LiquidText: React.FC<LiquidTextProps> = (props) => {
  const lines = parseTextLines(props.text || 'MEET\nPSY');
  const isJustified = props.align === 'justify';
  const fallback = (
    <div
      className={`relative w-full flex flex-col items-center justify-center select-none ${props.className || ''}`}
      style={{ height: props.height || '280px' }}
    >
      {lines.map((line, i) => (
        <h2
          key={i}
          className={`font-display text-6xl sm:text-8xl lg:text-9xl font-black uppercase ${isJustified ? 'tracking-[0.22em] text-center w-full' : 'tracking-tight'} bg-gradient-to-r from-purple-400 via-fuchsia-300 to-purple-200 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(168,85,247,0.4)]`}
        >
          {line}
        </h2>
      ))}
    </div>
  );

  return (
    <LiquidTextErrorBoundary fallback={fallback}>
      <LiquidTextInner {...props} />
    </LiquidTextErrorBoundary>
  );
};

export default LiquidText;
