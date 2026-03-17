import React from 'react';
import { MapPin, Phone, Zap } from 'lucide-react';
import { businessData } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
export function BrandHero() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/50 p-8 md:p-12">
      <div className="absolute top-0 right-0 -m-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -m-20 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl" />
      <div className="relative z-10 space-y-6">
        <div className="space-y-2">
          <Badge variant="outline" className="border-blue-500/50 text-blue-400 bg-blue-500/5 px-3 py-1">
            Local Growth Command Center
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              {businessData.name}
            </span>
          </h1>
        </div>
        <div className="flex flex-wrap gap-4 text-zinc-400 text-sm md:text-base">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800/50 border border-zinc-700/50 backdrop-blur-sm">
            <MapPin className="h-4 w-4 text-blue-500" />
            <span>{businessData.address}</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800/50 border border-zinc-700/50 backdrop-blur-sm">
            <Phone className="h-4 w-4 text-purple-500" />
            <span>{businessData.phone}</span>
          </div>
        </div>
        <div className="max-w-2xl p-6 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 shadow-xl group hover:border-blue-500/50 transition-colors">
          <div className="flex gap-4 items-start">
            <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 group-hover:scale-110 transition-transform">
              <Zap className="h-6 w-6 fill-current" />
            </div>
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Primary Hook</p>
              <p className="text-xl md:text-2xl font-medium text-zinc-100 italic leading-snug">
                "{businessData.hook}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}