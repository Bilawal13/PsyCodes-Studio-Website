import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { inquiryPayloadSchema, inquiryService } from '../services/inquiryService';
import { resendService } from '../services/resendService';
import { newsletterService } from '../services/newsletterService';
import { projectService } from '../services/projectService';
import { gameService } from '../services/gameService';
import { serviceOfferingsService } from '../services/serviceOfferingsService';
import { verifyAdminSession } from '../lib/supabase/auth';
import { mergeServicesCatalog, resolveServicePillar } from '../services/servicesCatalog';
import { SERVICE_PILLARS } from '../data/servicesData';
import { getLabExperiments } from '../data/labData';
import { supabase } from '../lib/supabase/client';
import type { Game, Service } from '../types';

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
      auth: {
        getUser: vi.fn(),
      },
    },
  };
});

import { isSupabaseConfigured, isDemoModeEnabled } from '../lib/supabase/client';

describe('PsyCodes Studio — Second Audit Automated Verification Suite', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(isSupabaseConfigured).mockReturnValue(true);
    vi.mocked(isDemoModeEnabled).mockReturnValue(false);
  });

  // 1. Inquiry Validation
  describe('1. Inquiry Validation', () => {
    it('accepts a valid inquiry payload and trims whitespace', () => {
      const result = inquiryPayloadSchema.safeParse({
        name: '  Amina Tariq  ',
        email: 'amina@example.com',
        project_type: 'Development & Engineering — SaaS Platforms',
        budget: '$10k - $25k',
        description: 'We need a multi-tenant web platform.',
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.name).toBe('Amina Tariq');
        expect(result.data.email).toBe('amina@example.com');
      }
    });

    it('rejects invalid emails, short names, and oversized descriptions', () => {
      expect(
        inquiryPayloadSchema.safeParse({
          name: 'A',
          email: 'not-an-email',
          project_type: 'Web',
        }).success
      ).toBe(false);

      expect(
        inquiryPayloadSchema.safeParse({
          name: 'Valid Name',
          email: 'valid@example.com',
          project_type: 'Web Platform',
          description: 'x'.repeat(5001),
        }).success
      ).toBe(false);
    });

    it('short-circuits honeypot bot submissions without touching Supabase', async () => {
      const res = await inquiryService.submit({
        name: 'Bot User',
        email: 'bot@spam.test',
        project_type: 'Spam Offer',
        budget: 'Flexible',
        preferred_contact: 'Email',
        description: 'Buy links',
        honeypot: 'http://spam-site.example',
      });
      expect(res.success).toBe(true);
      expect(res.persisted).toBe(false);
      expect(res.emailDispatched).toBe(false);
      expect(supabase.from).not.toHaveBeenCalled();
    });
  });

  // 2 & 3 & 4. Inquiry Persistence, Email Failure, Retry & Duplicate Prevention
  describe('2-4. Inquiry Persistence, Server-Authoritative Dispatch, Retry & Duplicate Prevention', () => {
    it('routes public submission through submit-inquiry Edge Function without direct browser DB insert', async () => {
      vi.mocked(supabase.functions.invoke).mockResolvedValue({
        data: {
          success: true,
          id: '11111111-1111-4111-8111-111111111111',
          persisted: true,
          emailDispatched: true,
          clientReceiptSent: true,
          studioStatus: 'sent',
          clientStatus: 'sent',
          receipt: {
            uid: 'PSC-2026-ABC123',
            name: 'Bilal Khan',
            email: 'bilal@example.com',
            project_type: 'AI & Automation',
            budget: 'Flexible',
            description: 'Automating our CRM pipeline.',
            created_at: '2026-12-01T00:00:00Z',
          },
        },
        error: null,
      });

      const res = await inquiryService.submit({
        name: 'Bilal Khan',
        email: 'bilal@example.com',
        project_type: 'AI & Automation',
        budget: 'Flexible',
        preferred_contact: 'Email',
        description: 'Automating our CRM pipeline.',
        turnstileToken: 'cf-token-123',
      });

      expect(res.persisted).toBe(true);
      expect(res.emailDispatched).toBe(true);
      expect(res.clientReceiptSent).toBe(true);
      expect(supabase.from).not.toHaveBeenCalled();
      expect(supabase.functions.invoke).toHaveBeenCalledWith(
        'submit-inquiry',
        expect.objectContaining({
          body: expect.objectContaining({
            name: 'Bilal Khan',
            email: 'bilal@example.com',
            turnstileToken: 'cf-token-123',
          }),
        })
      );
    });

    it('preserves persisted inquiry when email dispatch fails and supports idempotent retry', async () => {
      vi.mocked(supabase.functions.invoke).mockResolvedValueOnce({
        data: {
          success: true,
          id: '22222222-2222-4222-8222-222222222222',
          persisted: true,
          emailDispatched: false,
          clientReceiptSent: false,
          emailWarning: 'Resend 503 temporary outage',
          receipt: {
            uid: 'PSC-2026-XYZ789',
            name: 'Sara Ahmed',
            email: 'sara@example.com',
            project_type: 'Design & Branding',
            budget: 'Flexible',
            description: 'Brand refresh for Q3 launch.',
            created_at: '2026-12-01T00:00:00Z',
          },
        },
        error: null,
      });

      const res = await inquiryService.submit({
        name: 'Sara Ahmed',
        email: 'sara@example.com',
        project_type: 'Design & Branding',
        budget: 'Flexible',
        preferred_contact: 'Email',
        description: 'Brand refresh for Q3 launch.',
      });

      expect(res.persisted).toBe(true);
      expect(res.emailDispatched).toBe(false);
      expect(res.clientReceiptSent).toBe(false);
      expect(res.emailWarning).toContain('Resend 503');

      // Retry returns alreadyDispatched=true when server confirms both were delivered
      vi.mocked(supabase.functions.invoke).mockResolvedValueOnce({
        data: { success: true, studioSent: true, clientSent: true, alreadyDispatched: true },
        error: null,
      });

      const retryRes = await inquiryService.retryEmailDispatch(res.id);
      expect(retryRes.studioSent).toBe(true);
      expect(retryRes.clientSent).toBe(true);
      expect(retryRes.alreadyDispatched).toBe(true);
    });

    it('rejects dispatch if inquiryId is empty', async () => {
      const res = await resendService.dispatchReceiptEmails('');
      expect(res.studioSent).toBe(false);
      expect(res.clientSent).toBe(false);
      expect(res.error).toContain('persisted inquiry UUID');
    });
  });

  // 5. Admin Role Verification
  describe('5. Admin Role Verification', () => {
    it('rejects unauthenticated users', async () => {
      vi.mocked(supabase.auth.getUser).mockResolvedValue({
        data: { user: null },
        error: null,
      } as never);

      const res = await verifyAdminSession();
      expect(res.isAuthenticated).toBe(false);
      expect(res.isAdmin).toBe(false);
    });

    it('rejects authenticated non-admin members', async () => {
      vi.mocked(supabase.auth.getUser).mockResolvedValue({
        data: { user: { id: 'user-1', email: 'member@example.com' } },
        error: null,
      } as never);
      vi.mocked(supabase.from).mockReturnValue({
        select: () => ({
          eq: () => ({
            single: vi.fn().mockResolvedValue({
              data: { id: 'user-1', email: 'member@example.com', full_name: 'Member', role: 'member' },
              error: null,
            }),
          }),
        }),
      } as never);

      const res = await verifyAdminSession();
      expect(res.isAuthenticated).toBe(true);
      expect(res.isAdmin).toBe(false);
      expect(res.error).toContain('administrator role required');
    });

    it('accepts verified admin profile', async () => {
      vi.mocked(supabase.auth.getUser).mockResolvedValue({
        data: { user: { id: 'admin-1', email: 'admin@psycodes.com' } },
        error: null,
      } as never);
      vi.mocked(supabase.from).mockReturnValue({
        select: () => ({
          eq: () => ({
            single: vi.fn().mockResolvedValue({
              data: { id: 'admin-1', email: 'admin@psycodes.com', full_name: 'Admin', role: 'admin' },
              error: null,
            }),
          }),
        }),
      } as never);

      const res = await verifyAdminSession();
      expect(res.isAuthenticated).toBe(true);
      expect(res.isAdmin).toBe(true);
    });
  });

  // 6. Production No-Mock Fallback & Published Visibility
  describe('6. Production Mock Fallback Prevention & Published Filtering', () => {
    it('throws instead of silently returning mock projects/games when Supabase is unconfigured in production', async () => {
      vi.mocked(isSupabaseConfigured).mockReturnValue(false);
      vi.mocked(isDemoModeEnabled).mockReturnValue(false);

      await expect(projectService.getPublished()).rejects.toThrow('unavailable');
      await expect(gameService.getPublished()).rejects.toThrow('unavailable');
      await expect(projectService.getBySlug('fitlyfe')).rejects.toThrow('unavailable');
      await expect(gameService.getBySlug('balloon-popper')).rejects.toThrow('unavailable');
    });

    it('returns mock data ONLY when explicit demo mode is enabled', async () => {
      vi.mocked(isSupabaseConfigured).mockReturnValue(false);
      vi.mocked(isDemoModeEnabled).mockReturnValue(true);

      const projects = await projectService.getPublished();
      const games = await gameService.getPublished();
      expect(projects.every((p) => p.published)).toBe(true);
      expect(games.every((g) => g.published)).toBe(true);
    });
  });

  // 7. Project CRUD
  describe('7. Project CRUD', () => {
    it('creates, updates, and deletes projects via Supabase UUID', async () => {
      const sampleRow = {
        id: '11111111-1111-4111-8111-111111111111',
        slug: 'test-project',
        title: 'Test Project',
        short_description: 'Short summary',
        description: 'Full description',
        category: 'web',
        category_label: 'Web & SaaS',
        cover_image: '/assets/banner/psycodes_banner_dark.png',
        logo: null,
        screenshots: [],
        technologies: ['React'],
        features: [],
        project_url: null,
        play_store_url: null,
        github_url: null,
        status: 'In Production',
        featured: false,
        published: true,
        display_order: 1,
        engineering_challenge: null,
        core_architecture: null,
        runtime_target: null,
        state_paradigm: null,
        storage_engine: null,
        created_at: '2026-12-01T00:00:00Z',
        updated_at: '2026-12-01T00:00:00Z',
      };

      vi.mocked(supabase.from).mockReturnValue({
        insert: () => ({ select: () => ({ single: vi.fn().mockResolvedValue({ data: sampleRow, error: null }) }) }),
        update: () => ({ eq: () => ({ select: () => ({ single: vi.fn().mockResolvedValue({ data: { ...sampleRow, title: 'Updated' }, error: null }) }) }) }),
        delete: () => ({ eq: vi.fn().mockResolvedValue({ error: null }) }),
      } as never);

      const created = await projectService.create({
        slug: 'test-project',
        title: 'Test Project',
        short_description: 'Short summary',
        description: 'Full description',
        category: 'web',
        category_label: 'Web & SaaS',
        cover_image: '/assets/banner/psycodes_banner_dark.png',
      });
      expect(created.id).toBe(sampleRow.id);

      const updated = await projectService.update(sampleRow.id, { title: 'Updated' });
      expect(updated.title).toBe('Updated');

      await expect(projectService.delete(sampleRow.id)).resolves.toBeUndefined();
    });
  });

  // 8. Game CRUD & LAB Experiments Derivation
  describe('8. Game CRUD & LAB Experiments', () => {
    it('creates, updates, and deletes games and derives LAB experiments from published in_development games', async () => {
      const sampleGameRow = {
        id: '22222222-2222-4222-8222-222222222222',
        slug: 'proto-runner',
        title: 'Proto Runner',
        description: 'Fast arcade prototype',
        category: 'arcade',
        category_label: 'Arcade Action',
        thumbnail: '/assets/banner/psycodes_banner_dark.png',
        cover_image: '/assets/banner/psycodes_banner_dark.png',
        game_url: null,
        instructions: null,
        status: 'in_development',
        status_label: 'In Development',
        published: true,
        featured: false,
        display_order: 1,
        engine_spec: 'Unity 6',
        runtime_target: 'WebGL',
        controller_support: null,
        estimated_release: null,
        tech_details: null,
        hud_specs: {},
        game_features: [],
        created_at: '2026-12-01T00:00:00Z',
        updated_at: '2026-12-01T00:00:00Z',
      };

      vi.mocked(supabase.from).mockReturnValue({
        insert: () => ({ select: () => ({ single: vi.fn().mockResolvedValue({ data: sampleGameRow, error: null }) }) }),
        update: () => ({ eq: () => ({ select: () => ({ single: vi.fn().mockResolvedValue({ data: { ...sampleGameRow, status: 'playable' }, error: null }) }) }) }),
        delete: () => ({ eq: vi.fn().mockResolvedValue({ error: null }) }),
      } as never);

      const created = await gameService.create({
        slug: 'proto-runner',
        title: 'Proto Runner',
        description: 'Fast arcade prototype',
        thumbnail: '/assets/banner/psycodes_banner_dark.png',
        cover_image: '/assets/banner/psycodes_banner_dark.png',
      });
      expect(created.id).toBe(sampleGameRow.id);

      const experiments = getLabExperiments([
        created,
        { ...created, id: 'draft-id', published: false } as Game,
      ]);
      expect(experiments).toHaveLength(1);
      expect(experiments[0].slug).toBe('proto-runner');

      const updated = await gameService.update(sampleGameRow.id, { status: 'playable' });
      expect(updated.status).toBe('playable');

      await expect(gameService.delete(sampleGameRow.id)).resolves.toBeUndefined();
    });
  });

  // 9. Service CRUD & Unified Services Catalogue
  describe('9. Service CRUD & Unified Services Catalogue', () => {
    it('merges DB pillar overrides and exposes additional published offerings on /services', () => {
      const dbServices: Service[] = [
        {
          id: 'svc-1',
          slug: 'development',
          title: 'Custom Engineering & Web',
          discipline_tag: 'ENGINEERING',
          badge: 'CORE',
          category: 'engineering',
          description: 'Updated description from Admin CMS.',
          icon: 'Cpu',
          tech_stack: ['TypeScript'],
          deliverables: ['App'],
          display_order: 1,
          published: true,
        },
        {
          id: 'svc-2',
          slug: 'ai-audit',
          title: 'AI Readiness Audit',
          discipline_tag: 'ADVISORY',
          badge: 'NEW',
          category: 'engineering',
          description: 'End-to-end operational AI audit.',
          icon: 'Cpu',
          tech_stack: ['LLMs'],
          deliverables: ['Audit Report'],
          display_order: 10,
          published: true,
        },
      ];

      const merged = mergeServicesCatalog(dbServices);
      expect(merged.pillars).toHaveLength(1);
      expect(merged.pillars[0].title).toBe('Custom Engineering & Web');
      expect(merged.additionalOfferings).toHaveLength(1);
      expect(merged.additionalOfferings[0].slug).toBe('ai-audit');
    });

    it('supports service create, update, and delete via Supabase', async () => {
      const row = {
        id: '33333333-3333-4333-8333-333333333333',
        slug: 'ai-audit',
        title: 'AI Audit',
        discipline_tag: 'AI',
        badge: 'STUDIO',
        category: 'engineering',
        description: 'AI audit offering',
        icon: 'Cpu',
        tech_stack: ['OpenAI'],
        deliverables: ['Roadmap'],
        features: [],
        case_anchor: null,
        reliability_metric: null,
        display_order: 1,
        published: true,
        created_at: '2026-12-01T00:00:00Z',
        updated_at: '2026-12-01T00:00:00Z',
      };

      vi.mocked(supabase.from).mockReturnValue({
        insert: () => ({ select: () => ({ single: vi.fn().mockResolvedValue({ data: row, error: null }) }) }),
        update: () => ({ eq: () => ({ select: () => ({ single: vi.fn().mockResolvedValue({ data: { ...row, published: false }, error: null }) }) }) }),
        delete: () => ({ eq: vi.fn().mockResolvedValue({ error: null }) }),
      } as never);

      const created = await serviceOfferingsService.create({
        slug: 'ai-audit',
        title: 'AI Audit',
        description: 'AI audit offering',
      });
      expect(created.id).toBe(row.id);

      const updated = await serviceOfferingsService.update(row.id, { published: false });
      expect(updated.published).toBe(false);

      await expect(serviceOfferingsService.delete(row.id)).resolves.toBeUndefined();
    });
  });

  // 10. Newsletter Subscription
  describe('10. Newsletter Subscription', () => {
    it('rejects invalid email addresses', async () => {
      await expect(newsletterService.subscribe('invalid-email')).rejects.toThrow('valid email');
    });

    it('persists valid newsletter emails to Supabase', async () => {
      const insertMock = vi.fn().mockResolvedValue({ error: null });
      vi.mocked(supabase.from).mockReturnValue({ insert: insertMock } as never);

      const res = await newsletterService.subscribe('founder@example.com');
      expect(res.success).toBe(true);
      expect(insertMock).toHaveBeenCalledTimes(1);
    });
  });

  // 11 & 12. Routing, SEO, Sitemap & Robots Alignment
  describe('11-12. Route Navigation, SEO, Sitemap & Robots Contracts', () => {
    it('disallows both /admin and /admin-vault in public/robots.txt', () => {
      const robots = fs.readFileSync(path.resolve('public/robots.txt'), 'utf8');
      expect(robots).toContain('Disallow: /admin');
      expect(robots).toContain('Disallow: /admin-vault');
    });

    it('aligns all five canonical service pillars in sitemap.xml and servicesData', () => {
      const sitemap = fs.readFileSync(path.resolve('public/sitemap.xml'), 'utf8');
      expect(SERVICE_PILLARS).toHaveLength(5);
      for (const pillar of SERVICE_PILLARS) {
        expect(sitemap).toContain(`/services/${pillar.id}`);
        expect(pillar.offerings.length).toBeGreaterThanOrEqual(4);
      }
      expect(sitemap).toContain('/privacy');
      expect(sitemap).toContain('/terms');
    });

    it('keeps vercel.json SPA fallback rewrite for direct route navigation and refresh', () => {
      const vercel = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
      expect(vercel.rewrites[0].destination).toBe('/index.html');
    });
  });

  // 13. Final Hardening: Atomic Email Locking, Fail-Closed Rate Limit & Dynamic Service Detail Pages
  describe('13. Final Hardening — Dispatch Locking, Fail-Closed Rate Limit & Hidden Services', () => {
    it('handles concurrent in_progress lock without reporting false delivery', async () => {
      vi.mocked(supabase.functions.invoke).mockResolvedValueOnce({
        data: {
          success: false,
          studioSent: false,
          clientSent: false,
          studioStatus: 'in_progress',
          clientStatus: 'in_progress',
          alreadyDispatched: false,
          error: 'studio email dispatch is currently in progress.',
        },
        error: null,
      });

      const res = await resendService.dispatchReceiptEmails(
        '44444444-4444-4444-8444-444444444444'
      );
      expect(res.studioSent).toBe(false);
      expect(res.clientSent).toBe(false);
      expect(res.studioStatus).toBe('in_progress');
      expect(res.clientStatus).toBe('in_progress');
    });

    it('rejects submission cleanly when Edge Function fails closed on rate-limit outage (HTTP 503)', async () => {
      vi.mocked(supabase.functions.invoke).mockResolvedValueOnce({
        data: {
          success: false,
          persisted: false,
          error: 'Rate-limit service temporarily unavailable. Please retry shortly.',
        },
        error: null,
      });

      await expect(
        inquiryService.submit({
          name: 'Usman Ali',
          email: 'usman@example.com',
          project_type: 'DevOps & Cloud Solutions',
          budget: 'Flexible',
          preferred_contact: 'Email',
          description: 'Need Kubernetes CI/CD setup.',
        })
      ).rejects.toThrow('Rate-limit service temporarily unavailable');
      expect(supabase.from).not.toHaveBeenCalled();
    });

    it('verifies Edge Function & migrations enforce atomic claim, Resend Idempotency-Key, and fail-closed rate limiting', () => {
      const sharedDispatcher = fs.readFileSync(
        path.resolve('supabase/functions/_shared/inquiryEmailDispatcher.ts'),
        'utf8'
      );
      const submitFn = fs.readFileSync(
        path.resolve('supabase/functions/submit-inquiry/index.ts'),
        'utf8'
      );
      const migration = fs.readFileSync(
        path.resolve('supabase/migrations/20261201200000_final_remaining_fixes.sql'),
        'utf8'
      );

      expect(sharedDispatcher).toContain('claim_inquiry_email_dispatch');
      expect(sharedDispatcher).toContain('finalize_inquiry_email_dispatch');
      expect(sharedDispatcher).toContain("'Idempotency-Key': idempotencyKey");
      expect(sharedDispatcher).toContain('Rate-limit service temporarily unavailable');
      expect(submitFn).toContain('ANTI_SPAM_MODE');
      expect(submitFn).toContain('verifyTurnstileServerSide');
      expect(migration).toContain('get_public_services_catalog');
      expect(migration).toContain('Only admins can insert inquiries directly');
      expect(migration).toContain('manual_review_required');
    });

    it('hides unpublished canonical pillars and shows intentional empty state when all pillars are unpublished', () => {
      const allHidden: Service[] = SERVICE_PILLARS.map((p, idx) => ({
        id: `svc-${idx}`,
        slug: p.id,
        title: p.title,
        discipline_tag: 'CORE',
        badge: 'PILLAR',
        category: 'engineering',
        description: p.overview,
        icon: 'Cpu',
        tech_stack: [],
        deliverables: [],
        display_order: idx + 1,
        published: false,
      }));

      const merged = mergeServicesCatalog(allHidden);
      expect(merged.pillars).toHaveLength(0);
      expect(merged.isEmpty).toBe(true);

      const detail = resolveServicePillar('development', allHidden);
      expect(detail.pillar).toBeNull();
    });

    it('resolves dynamic admin edits on ServicePillarPage detail routes and hides unpublished pillars', () => {
      const dbServices: Service[] = [
        {
          id: 'svc-dev',
          slug: 'development',
          title: 'Bespoke Product Engineering',
          discipline_tag: 'ENGINEERING',
          badge: 'CORE',
          category: 'engineering',
          description: 'Admin-updated engineering description for detail page.',
          icon: 'Cpu',
          tech_stack: ['TypeScript'],
          deliverables: ['Web App'],
          display_order: 1,
          published: true,
        },
        {
          id: 'svc-ai',
          slug: 'ai-automation',
          title: 'AI & Automation',
          discipline_tag: 'AI',
          badge: 'CORE',
          category: 'ai',
          description: 'Hidden pillar',
          icon: 'Cpu',
          tech_stack: [],
          deliverables: [],
          display_order: 2,
          published: false,
        },
      ];

      const devDetail = resolveServicePillar('development', dbServices);
      expect(devDetail.pillar?.title).toBe('Bespoke Product Engineering');
      expect(devDetail.pillar?.overview).toBe('Admin-updated engineering description for detail page.');

      const hiddenDetail = resolveServicePillar('ai-automation', dbServices);
      expect(hiddenDetail.pillar).toBeNull();
    });
  });
});
