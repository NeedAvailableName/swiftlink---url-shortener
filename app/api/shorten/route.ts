import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { nanoid } from 'nanoid';
import { z } from 'zod';

const urlSchema = z.object({
  url: z.string().url('Invalid URL format'),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    let { url } = body;
    
    // Add protocol if missing
    if (url && !/^https?:\/\//i.test(url)) {
      url = `https://${url}`;
    }

    const { url: validatedUrl } = urlSchema.parse({ url });

    // Check if URL already exists
    const existing = await prisma.shortUrl.findFirst({
      where: { originalUrl: validatedUrl },
    });

    if (existing) {
      return NextResponse.json(existing);
    }

    // Generate unique short code
    let shortCode = nanoid(6);
    let isUnique = false;

    while (!isUnique) {
      const check = await prisma.shortUrl.findUnique({
        where: { shortCode },
      });
      if (!check) {
        isUnique = true;
      } else {
        shortCode = nanoid(6);
      }
    }

    const newShortUrl = await prisma.shortUrl.create({
      data: {
        originalUrl: validatedUrl,
        shortCode,
      },
    });

    return NextResponse.json(newShortUrl);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0].message }, { status: 400 });
    }
    console.error('Shorten error:', error);
    return NextResponse.json({ error: 'Failed to shorten URL' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const recentUrls = await prisma.shortUrl.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
    });
    return NextResponse.json(recentUrls);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch URLs' }, { status: 500 });
  }
}
