import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';

interface PageProps {
  params: Promise<{ shortCode: string }>;
}

export default async function RedirectPage({ params }: PageProps) {
  const { shortCode } = await params;

  const urlData = await prisma.shortUrl.findUnique({
    where: { shortCode },
  });

  if (!urlData) {
    redirect('/');
    return;
  }

  // Increment click count (optional, but good for tracking)
  await prisma.shortUrl.update({
    where: { id: urlData.id },
    data: { clicks: { increment: 1 } },
  });

  redirect(urlData.originalUrl);
}
