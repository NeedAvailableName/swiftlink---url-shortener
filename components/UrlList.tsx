'use client';

import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Copy, Check, MousePointer2, Calendar } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

interface ShortUrl {
  id: string;
  originalUrl: string;
  shortCode: string;
  createdAt: string;
  clicks: number;
}

interface Props {
  urls: ShortUrl[];
}

export default function UrlList({ urls }: Props) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = async (code: string, id: string) => {
    const shortUrl = `${window.location.origin}/${code}`;
    await navigator.clipboard.writeText(shortUrl);
    setCopiedId(id);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (urls.length === 0) return null;

  return (
    <div className="mt-12 w-full max-w-4xl mx-auto">
      <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-6 flex items-center gap-2">
        Recent Links
        <span className="h-px flex-1 bg-zinc-200" />
      </h2>
      <div className="grid gap-4">
        <AnimatePresence mode="popLayout">
          {urls.map((url) => (
            <motion.div
              key={url.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-zinc-200 p-4 rounded-2xl shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-lg font-bold text-emerald-600 font-mono">
                      {window.location.host}/{url.shortCode}
                    </span>
                    <button
                      onClick={() => copyToClipboard(url.shortCode, url.id)}
                      className="p-1.5 hover:bg-zinc-100 rounded-lg transition-colors text-zinc-400 hover:text-emerald-600"
                    >
                      {copiedId === url.id ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <p className="text-sm text-zinc-500 truncate max-w-md">
                    {url.originalUrl}
                  </p>
                </div>

                <div className="flex items-center gap-6 text-zinc-400 text-xs font-medium border-t md:border-t-0 pt-3 md:pt-0">
                  <div className="flex items-center gap-1.5">
                    <MousePointer2 className="h-3.5 w-3.5" />
                    {url.clicks} clicks
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(url.createdAt).toLocaleDateString()}
                  </div>
                  <a
                    href={`/${url.shortCode}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-emerald-600 hover:underline"
                  >
                    Visit
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
