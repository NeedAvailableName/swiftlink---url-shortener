import { describe, it, expect, vi, beforeEach } from 'vitest';
import { redirect } from 'next/navigation';
import RedirectPage from '@/app/[shortCode]/page';
import { prisma } from '@/lib/prisma';

// Mock next/navigation
vi.mock('next/navigation', () => ({
  redirect: vi.fn(),
}));

// Mock prisma
vi.mock('@/lib/prisma', () => ({
  prisma: {
    shortUrl: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  },
}));

describe('RedirectPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('redirects to root if short code is not found', async () => {
    (prisma.shortUrl.findUnique as any).mockResolvedValue(null);

    await RedirectPage({ params: Promise.resolve({ shortCode: 'nonexistent' }) });

    expect(redirect).toHaveBeenCalledWith('/');
  });

  it('redirects to original URL if short code is found and increments click count', async () => {
    const mockUrlData = {
      id: '1',
      originalUrl: 'https://example.com',
      shortCode: 'valid',
    };

    (prisma.shortUrl.findUnique as any).mockResolvedValue(mockUrlData);
    (prisma.shortUrl.update as any).mockResolvedValue(mockUrlData);

    await RedirectPage({ params: Promise.resolve({ shortCode: 'valid' }) });

    expect(prisma.shortUrl.update).toHaveBeenCalledWith({
      where: { id: mockUrlData.id },
      data: { clicks: { increment: 1 } },
    });
    expect(redirect).toHaveBeenCalledWith('https://example.com');
  });
});
