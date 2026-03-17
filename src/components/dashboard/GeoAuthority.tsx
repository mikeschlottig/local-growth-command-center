import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Map, Landmark, Search, Activity } from 'lucide-react';
import { businessData } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
export function GeoAuthority() {
  return (
    <Card className="h-full bg-zinc-900 border-zinc-800 text-zinc-50 relative overflow-hidden flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium">GEO Authority</CardTitle>
          <Map className="h-5 w-5 text-indigo-500" />
        </div>
        <CardDescription className="text-zinc-400">Semantic Neighborhood Profile</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 flex-1">
        {/* Heatmap Visualization Area */}
        <div className="relative aspect-video rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden group">
          <div className="absolute inset-0 opacity-20 pointer-events-none grayscale contrast-125">
             <img 
               src="https://images.unsplash.com/photo-1524850041227-6177e4f483a4?auto=format&fit=crop&q=80&w=800" 
               alt="Map Background" 
               className="w-full h-full object-cover"
             />
          </div>
          {/* Heatmap Glow Points */}
          {businessData.geoAuthority.heatmap.map((point, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.2, type: "spring" }}
              className="absolute group/point"
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
            >
              <div 
                className="relative -translate-x-1/2 -translate-y-1/2 cursor-help"
                style={{ width: `${40 * point.intensity}px`, height: `${40 * point.intensity}px` }}
              >
                <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-60 animate-pulse" />
                <div className="absolute inset-0 bg-blue-400 rounded-full border border-white/20 shadow-lg shadow-blue-500/50" />
                {/* Tooltip on Hover */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-zinc-900 border border-zinc-800 px-2 py-1 rounded text-[10px] whitespace-nowrap opacity-0 group-hover/point:opacity-100 transition-opacity z-10">
                  {point.label}: {Math.round(point.intensity * 100)}% Authority
                </div>
              </div>
            </motion.div>
          ))}
          <div className="absolute bottom-2 right-2 flex items-center gap-2 bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 px-2 py-1 rounded-full text-[10px] text-zinc-400">
            <Activity className="h-3 w-3 text-green-500 animate-bounce" />
            Live Ranking Activity
          </div>
        </div>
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
      </CardContent>
    </Card>
  );
}