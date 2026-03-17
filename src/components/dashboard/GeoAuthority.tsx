import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Map, Landmark, Search } from 'lucide-react';
import { businessData } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
export function GeoAuthority() {
  return (
    <Card className="h-full bg-zinc-900 border-zinc-800 text-zinc-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium">GEO Authority</CardTitle>
          <Map className="h-5 w-5 text-indigo-500" />
        </div>
        <CardDescription className="text-zinc-400">Semantic Neighborhood Profile</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-zinc-300">
            <Landmark className="h-4 w-4 text-indigo-400" />
            <span className="font-semibold uppercase text-2xs tracking-wider">Top Landmarks</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {businessData.geoAuthority.landmarks.map((landmark) => (
              <Badge key={landmark} variant="secondary" className="bg-zinc-800 text-zinc-300 border-zinc-700">
                {landmark}
              </Badge>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-zinc-300">
            <Search className="h-4 w-4 text-blue-400" />
            <span className="font-semibold uppercase text-2xs tracking-wider">Local Semantic Cloud</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {businessData.geoAuthority.neighborhoods.map((n) => (
              <span key={n} className="text-xs px-2 py-1 rounded bg-blue-500/5 text-blue-300/80 border border-blue-500/10">
                {n}
              </span>
            ))}
            {businessData.geoAuthority.semanticTerms.map((t) => (
              <span key={t} className="text-xs px-2 py-1 rounded bg-purple-500/5 text-purple-300/80 border border-purple-500/10">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 mt-2">
          <p className="text-xs leading-relaxed text-indigo-200">
            Your GEO footprint is strong in <span className="font-bold text-white">Seattle</span>. Ranking for "Emergency Plumber" is top 3 in 5 core neighborhoods.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}