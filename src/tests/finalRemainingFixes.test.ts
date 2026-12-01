import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { serviceOfferingsService } from '../services/serviceOfferingsService';
import { mergeServicesCatalog, resolveServicePillar } from '../services/servicesCatalog';
import { inquiryService } from '../services/inquiryService';
import { executeRecipientDispatch } from '../lib/emailDispatchEngine';
import { SERVICE_PILLARS } from '../data/servicesData';
import { supabase } from '../lib/supabase/client';
// @ts-expect-error ESM script module tested directly for SEO route resolution
import { resolvePrerenderServiceRoutes, generateSitemapXml } from '../../scripts/prerender-meta.mjs';

vi.mock('../lib/supabase/client', async () => {
  const actual = await vi.importActual<typeof import('../lib/supabase/client')>(
    '../lib/supabase/client'
  );
  return {
    ...actual,
    isSupabaseConfigured: vi.fn(() => true),
    isDemoModeEnabled: vi.fn(() => false),
    supabase: {
      from: vi.fn(),
      rpc: vi.fn(),
      functions: {
        invoke: vi.fn(),
      },
    },
  };
});

import { isSupabaseConfigured, isDemoModeEnabled } from '../lib/supabase/client';

describe('Final Remaining Production Fixes — Regression & Security Suite', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(isSupabaseConfigured).mockReturnValue(true);
    vi.mocked(isDemoModeEnabled).mockReturnValue(false);
  });

  // ============================================================================
  // PHASE 1 — SERVICES CATALOGUE INITIALIZATION, FETCHING & SEO CONSISTENCY
  // ============================================================================
  describe('Phase 1 & 4 — Services Catalogue Initialization, Fetching & SEO Routes', () => {
    it('fresh genuinely uninitialized DB (initialized=false, services=[]) shows all 5 static default pillars', async () => {
      vi.mocked(supabase.rpc).mockResolvedValueOnce({
        data: [{ initialized: false, services: [] }],
        error: null,
      } as never);

      const catalog = await serviceOfferingsService.getPublicCatalog();
      expect(catalog.initialized).toBe(false);
      expect(catalog.services).toEqual([]);

      const merged = mergeServicesCatalog(catalog.services, { initialized: catalog.initialized });
      expect(merged.pillars).toHaveLength(SERVICE_PILLARS.length);
      expect(merged.isEmpty).toBe(false);

      const seoRoutes = resolvePrerenderServiceRoutes(catalog);
      expect(seoRoutes).toHaveLength(SERVICE_PILLARS.length);
    });

    it('initialized DB with ALL pillars unpublished (initialized=true, services=[]) restores ZERO static pillars', async () => {
      vi.mocked(supabase.rpc).mockResolvedValueOnce({
        data: [{ initialized: true, services: [] }],
        error: null,
      } as never);

      const catalog = await serviceOfferingsService.getPublicCatalog();
      expect(catalog.initialized).toBe(true);
      expect(catalog.services).toEqual([]);

      const merged = mergeServicesCatalog(catalog.services, { initialized: catalog.initialized });
      expect(merged.pillars).toHaveLength(0);
      expect(merged.additionalOfferings).toHaveLength(0);
      expect(merged.isEmpty).toBe(true);

      const detail = resolveServicePillar('development', catalog.services, {
        initialized: catalog.initialized,
      });
      expect(detail.pillar).toBeNull();
      expect(detail.allPillars).toHaveLength(0);

      const seoRoutes = resolvePrerenderServiceRoutes(catalog);
      expect(seoRoutes).toHaveLength(0);

      const sitemap = generateSitemapXml(seoRoutes, 'https://www.psycodestudio.tech');
      expect(sitemap).not.toContain('/services/development');
    });

    it('initialized DB with 1 published pillar shows ONLY that pillar and its edited metadata', async () => {
      vi.mocked(supabase.rpc).mockResolvedValueOnce({
        data: [
          {
            initialized: true,
            services: [
              {
                id: 'svc-1',
                slug: 'ai-automation',
                title: 'Autonomous AI Systems',
                discipline_tag: 'AI',
                badge: 'CORE',
                category: 'ai',
                description: 'Custom enterprise AI agents.',
                icon: 'Cpu',
                tech_stack: ['Python'],
                deliverables: ['Agent'],
                features: [],
                case_anchor: null,
                reliability_metric: null,
                display_order: 1,
                published: true,
                created_at: '2026-12-01T00:00:00Z',
                updated_at: '2026-12-01T00:00:00Z',
              },
            ],
          },
        ],
        error: null,
      } as never);

      const catalog = await serviceOfferingsService.getPublicCatalog();
      const merged = mergeServicesCatalog(catalog.services, { initialized: catalog.initialized });
      expect(merged.pillars).toHaveLength(1);
      expect(merged.pillars[0].id).toBe('ai-automation');
      expect(merged.pillars[0].title).toBe('Autonomous AI Systems');
      expect(merged.pillars[0].overview).toBe('Custom enterprise AI agents.');

      const aiDetail = resolveServicePillar('ai-automation', catalog.services, {
        initialized: catalog.initialized,
      });
      expect(aiDetail.pillar?.title).toBe('Autonomous AI Systems');

      const hiddenDetail = resolveServicePillar('development', catalog.services, {
        initialized: catalog.initialized,
      });
      expect(hiddenDetail.pillar).toBeNull();

      const seoRoutes = resolvePrerenderServiceRoutes(catalog);
      expect(seoRoutes).toHaveLength(1);
      expect(seoRoutes[0].route).toBe('/services/ai-automation');
      expect(seoRoutes[0].title).toContain('Autonomous AI Systems');
    });

    it('handles mixed published/unpublished pillars and published/unpublished additional offerings', () => {
      const merged = mergeServicesCatalog(
        [
          {
            id: '1',
            slug: 'development',
            title: 'Engineering',
            discipline_tag: 'ENG',
            badge: 'CORE',
            category: 'engineering',
            description: 'Live engineering',
            icon: 'Cpu',
            tech_stack: [],
            deliverables: [],
            display_order: 1,
            published: true,
          },
          {
            id: '2',
            slug: 'design-branding',
            title: 'Hidden Design',
            discipline_tag: 'DESIGN',
            badge: 'CORE',
            category: 'design',
            description: 'Unpublished',
            icon: 'Cpu',
            tech_stack: [],
            deliverables: [],
            display_order: 2,
            published: false,
          },
          {
            id: '3',
            slug: 'security-audit',
            title: 'Security Audit',
            discipline_tag: 'SEC',
            badge: 'NEW',
            category: 'engineering',
            description: 'Published additional offering',
            icon: 'Cpu',
            tech_stack: [],
            deliverables: [],
            display_order: 5,
            published: true,
          },
          {
            id: '4',
            slug: 'secret-offering',
            title: 'Draft Offering',
            discipline_tag: 'SEC',
            badge: 'DRAFT',
            category: 'engineering',
            description: 'Should never appear publicly',
            icon: 'Cpu',
            tech_stack: [],
            deliverables: [],
            display_order: 6,
            published: false,
          },
        ],
        { initialized: true }
      );

      expect(merged.pillars.map((p) => p.id)).toEqual(['development']);
      expect(merged.additionalOfferings.map((o) => o.slug)).toEqual(['security-audit']);
    });

    it('never restores default static SEO service routes when a configured Supabase RPC fails', () => {
      const seoRoutes = resolvePrerenderServiceRoutes({
        status: 'error',
        initialized: false,
        services: [],
        error: 'HTTP 503 Service Unavailable',
      });
      expect(seoRoutes).toEqual([]);
    });

    it('isolates useScroll(target: containerRef) inside HomeServicesDeck so it never mounts with a null ref during isLoading', () => {
      const src = fs.readFileSync(
        path.resolve('src/components/home/HomeServicesSection.tsx'),
        'utf8'
      );
      const deckIdx = src.indexOf('const HomeServicesDeck');
      const useScrollIdx = src.indexOf('const { scrollYProgress } = useScroll({');
      const outerIdx = src.indexOf('export const HomeServicesSection');
      expect(deckIdx).toBeGreaterThan(-1);
      expect(useScrollIdx).toBeGreaterThan(deckIdx);
      expect(useScrollIdx).toBeLessThan(outerIdx);
      expect(src).toContain('<HomeServicesDeck');
    });
  });

  // ============================================================================
  // PHASE 2 — SERVER-SIDE INQUIRY SUBMISSION (TURNSTILE + RATE LIMIT BEFORE INSERT)
  // ============================================================================
  describe('Phase 2 — Server-Side Inquiry Submission & Direct INSERT Removal', () => {
    const validInput = {
      name: 'Zainab Malik',
      email: 'zainab@example.com',
      project_type: 'Development & Engineering',
      budget: '$10k - $25k',
      preferred_contact: 'Email',
      description: 'Building a SaaS dashboard.',
      turnstileToken: 'valid-cf-token',
    };

    it('rejects missing, invalid, or expired Turnstile tokens from submit-inquiry without touching DB directly', async () => {
      for (const errMsg of [
        'Anti-spam verification token is required.',
        'Anti-spam verification failed or expired. Please complete the challenge again.',
      ]) {
        vi.mocked(supabase.functions.invoke).mockResolvedValueOnce({
          data: { success: false, persisted: false, error: errMsg },
          error: null,
        });

        await expect(
          inquiryService.submit({ ...validInput, turnstileToken: '' })
        ).rejects.toThrow(errMsg);
        expect(supabase.from).not.toHaveBeenCalled();
      }
    });

    it('rejects rate limit exceeded (429), rate-limit RPC failure (503), and DB insert failure (502)', async () => {
      for (const errMsg of [
        'Too many requests. Please try again later.',
        'Rate-limit service temporarily unavailable. Please retry shortly.',
        'Unable to save your inquiry right now.',
      ]) {
        vi.mocked(supabase.functions.invoke).mockResolvedValueOnce({
          data: { success: false, persisted: false, error: errMsg },
          error: null,
        });

        await expect(inquiryService.submit(validInput)).rejects.toThrow(errMsg);
        expect(supabase.from).not.toHaveBeenCalled();
      }
    });

    it('verifies SQL migration removes direct anonymous INSERT policy on public.inquiries', () => {
      const sql = fs.readFileSync(
        path.resolve('supabase/migrations/20261201200000_final_remaining_fixes.sql'),
        'utf8'
      );
      expect(sql).toContain("AND cmd IN ('INSERT', 'ALL')");
      expect(sql).toContain('CREATE POLICY "Only admins can insert inquiries directly"');
      expect(sql).toContain('WITH CHECK (public.is_admin())');
    });
  });

  // ============================================================================
  // PHASE 3 — HARDENED EMAIL DISPATCH FINALIZATION & UNCERTAIN DELIVERY RECOVERY
  // ============================================================================
  describe('Phase 3 — Atomic Claim, Finalization Retry & Uncertain Delivery Engine', () => {
    const inquiryId = '55555555-5555-4555-8555-555555555555';

    it('handles fresh claim -> provider sent -> finalized with providerMessageId', async () => {
      const sendProvider = vi.fn().mockResolvedValue({ outcome: 'sent', messageId: 're_msg_001' });
      const finalize = vi.fn().mockResolvedValue(true);

      const res = await executeRecipientDispatch(inquiryId, 'studio', {
        claim: vi.fn().mockResolvedValue({
          state: 'claimed',
          idempotencyKey: `inquiry-${inquiryId}-studio`,
        }),
        sendProvider,
        finalize,
      });

      expect(res.status).toBe('sent');
      expect(res.providerMessageId).toBe('re_msg_001');
      expect(res.finalizeAttempts).toBe(1);
      expect(sendProvider).toHaveBeenCalledWith('studio', `inquiry-${inquiryId}-studio`);
      expect(finalize).toHaveBeenCalledWith(inquiryId, 'studio', 'sent', 're_msg_001', undefined);
    });

    it('blocks concurrent dispatch when claim returns in_progress', async () => {
      const sendProvider = vi.fn();
      const res = await executeRecipientDispatch(inquiryId, 'studio', {
        claim: vi.fn().mockResolvedValue({
          state: 'in_progress',
          idempotencyKey: `inquiry-${inquiryId}-studio`,
        }),
        sendProvider,
        finalize: vi.fn(),
      });

      expect(res.status).toBe('in_progress');
      expect(sendProvider).not.toHaveBeenCalled();
    });

    it('returns alreadySent=true without calling provider when already_sent', async () => {
      const sendProvider = vi.fn();
      const res = await executeRecipientDispatch(inquiryId, 'client', {
        claim: vi.fn().mockResolvedValue({
          state: 'already_sent',
          idempotencyKey: `inquiry-${inquiryId}-client`,
        }),
        sendProvider,
        finalize: vi.fn(),
      });

      expect(res.status).toBe('sent');
      expect(res.alreadySent).toBe(true);
      expect(sendProvider).not.toHaveBeenCalled();
    });

    it('treats provider network/timeout throw as uncertain (never assumes unsent) and records uncertain in DB', async () => {
      const finalize = vi.fn().mockResolvedValue(true);
      const res = await executeRecipientDispatch(inquiryId, 'studio', {
        claim: vi.fn().mockResolvedValue({
          state: 'claimed',
          idempotencyKey: `inquiry-${inquiryId}-studio`,
        }),
        sendProvider: vi.fn().mockRejectedValue(new Error('AbortError: timeout')),
        finalize,
      });

      expect(res.status).toBe('uncertain');
      expect(finalize).toHaveBeenCalledWith(
        inquiryId,
        'studio',
        'uncertain',
        undefined,
        expect.stringContaining('uncertain')
      );
    });

    it('retries DB finalization 3 times after provider success and explicitly reports finalizationFailed if all fail', async () => {
      const finalize = vi.fn().mockResolvedValue(false);
      const res = await executeRecipientDispatch(inquiryId, 'studio', {
        claim: vi.fn().mockResolvedValue({
          state: 'claimed',
          idempotencyKey: `inquiry-${inquiryId}-studio`,
        }),
        sendProvider: vi.fn().mockResolvedValue({ outcome: 'sent', messageId: 're_msg_999' }),
        finalize,
        maxFinalizeAttempts: 3,
      });

      expect(finalize).toHaveBeenCalledTimes(3);
      expect(res.status).toBe('uncertain');
      expect(res.finalizationFailed).toBe(true);
      expect(res.providerMessageId).toBe('re_msg_999');
    });

    it('halts instead of blindly retrying when 24h idempotency window expired (manual_review_required)', async () => {
      const sendProvider = vi.fn();
      const res = await executeRecipientDispatch(inquiryId, 'client', {
        claim: vi.fn().mockResolvedValue({
          state: 'manual_review_required',
          idempotencyKey: `inquiry-${inquiryId}-client`,
        }),
        sendProvider,
        finalize: vi.fn(),
      });

      expect(res.status).toBe('manual_review_required');
      expect(sendProvider).not.toHaveBeenCalled();
    });

    it('keeps studio and client delivery states independent with deterministic idempotency keys', async () => {
      const studioRes = await executeRecipientDispatch(inquiryId, 'studio', {
        claim: vi.fn().mockResolvedValue({
          state: 'claimed',
          idempotencyKey: `inquiry-${inquiryId}-studio`,
        }),
        sendProvider: vi.fn().mockResolvedValue({ outcome: 'sent', messageId: 're_studio_1' }),
        finalize: vi.fn().mockResolvedValue(true),
      });

      const clientRes = await executeRecipientDispatch(inquiryId, 'client', {
        claim: vi.fn().mockResolvedValue({
          state: 'claimed',
          idempotencyKey: `inquiry-${inquiryId}-client`,
        }),
        sendProvider: vi.fn().mockResolvedValue({
          outcome: 'failed',
          error: 'Domain not verified',
        }),
        finalize: vi.fn().mockResolvedValue(true),
      });

      expect(studioRes.status).toBe('sent');
      expect(studioRes.idempotencyKey).toBe(`inquiry-${inquiryId}-studio`);
      expect(clientRes.status).toBe('failed');
      expect(clientRes.idempotencyKey).toBe(`inquiry-${inquiryId}-client`);
    });
  });
});
