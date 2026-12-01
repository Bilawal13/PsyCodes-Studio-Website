import { describe, it, expect } from 'vitest';
import { inquiryPayloadSchema } from '../services/inquiryService';
import { generateReceiptUID } from '../utils/receiptGenerator';
import { SERVICE_PILLARS } from '../data/servicesData';
import { STUDIO_TEAM } from '../data/studioData';
import { PROJECTS, GAMES } from '../data/mockData';
import { normalizeLabProject } from '../data/labData';
import { normalizeArcadeGame } from '../data/arcadeData';

describe('Inquiry Validation & Receipt Contract', () => {
  it('accepts a valid inquiry payload and applies defaults', () => {
    const res = inquiryPayloadSchema.safeParse({
      name: 'Bilawal Feroze',
      email: 'client@example.com',
      project_type: 'Development & Engineering',
      description: 'Building a web application.',
    });
    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.data.budget).toBe('Flexible');
      expect(res.data.timeline).toBe('Standard');
      expect(res.data.nda_requested).toBe(false);
    }
  });

  it('rejects invalid email and short names', () => {
    const badEmail = inquiryPayloadSchema.safeParse({
      name: 'Alex',
      email: 'not-an-email',
      project_type: 'AI Automation',
    });
    expect(badEmail.success).toBe(false);

    const shortName = inquiryPayloadSchema.safeParse({
      name: 'A',
      email: 'alex@example.com',
      project_type: 'AI Automation',
    });
    expect(shortName.success).toBe(false);
  });

  it('generates unique human-readable receipt UIDs separate from DB UUIDs', () => {
    const uid1 = generateReceiptUID();
    const uid2 = generateReceiptUID();
    expect(uid1).toMatch(/^PSC-\d{4}-[A-Z0-9]+$/);
    expect(uid2).toMatch(/^PSC-\d{4}-[A-Z0-9]+$/);
    expect(uid1).not.toBe(uid2);
  });
});

describe('Canonical Service Pillars & Content Integrity', () => {
  it('defines all 5 canonical service pillars with unique slugs, 3D visuals, offerings, and outcomes', () => {
    expect(SERVICE_PILLARS).toHaveLength(5);
    const ids = SERVICE_PILLARS.map((p) => p.id);
    expect(ids).toEqual([
      'development',
      'ai-automation',
      'content-media',
      'design-branding',
      'devops-cloud',
    ]);

    for (const pillar of SERVICE_PILLARS) {
      expect(pillar.heroImage).toMatch(/^\/assets\/images\/services\/service_/);
      expect(pillar.offerings.length).toBeGreaterThanOrEqual(4);
      expect(pillar.benefits).toHaveLength(3);
      expect(pillar.outcomeStatement.length).toBeGreaterThan(10);
    }
  });

  it('exposes only verified studio team members with real local portraits', () => {
    expect(STUDIO_TEAM.length).toBeGreaterThanOrEqual(1);
    for (const member of STUDIO_TEAM) {
      expect(member.portrait).toMatch(/^\/assets\//);
      expect(member.portrait).not.toContain('unsplash.com');
    }
  });
});

describe('LAB & Arcade Data Normalization', () => {
  it('filters published projects and normalizes LAB metadata cleanly', () => {
    const published = PROJECTS.filter((p) => p.published !== false).map(normalizeLabProject);
    expect(published.length).toBeGreaterThan(0);
    for (const proj of published) {
      expect(proj.slug).toBeTruthy();
      expect(proj.primaryCategoryLabel).toBeTruthy();
    }
  });

  it('normalizes Arcade games and clearly distinguishes playable vs in-development titles', () => {
    const normalized = GAMES.filter((g) => g.published !== false).map(normalizeArcadeGame);
    expect(normalized.length).toBeGreaterThan(0);
    const playable = normalized.filter((g) => g.playable);
    expect(playable.length).toBeGreaterThanOrEqual(1);
  });
});
