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
          <div className="absolute inset-0 opacity-40 pointer-events-none grayscale contrast-150 saturate-0">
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
              transition={{ delay: i * 0.15, type: "spring", stiffness: 120 }}
              className="absolute z-10 group/point"
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
            >
              <div
                className="relative -translate-x-1/2 -translate-y-1/2 cursor-help"
                style={{ width: `${50 * point.intensity}px`, height: `${50 * point.intensity}px` }}
              >
                <div className="absolute inset-0 bg-blue-600 rounded-full blur-2xl opacity-70 animate-pulse duration-[3s]" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full border border-white/40 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                {/* Tooltip on Hover */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-zinc-900/95 backdrop-blur-md border border-zinc-700 px-3 py-1.5 rounded-lg text-[10px] whitespace-nowrap opacity-0 group-hover/point:opacity-100 transition-all duration-200 scale-90 group-hover/point:scale-100 shadow-2xl z-50 pointer-events-none">
                  <p className="font-bold text-zinc-100">{point.label}</p>
                  <p className="text-blue-400">{Math.round(point.intensity * 100)}% Authority</p>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="absolute bottom-3 right-3 flex items-center gap-2 bg-zinc-900/90 backdrop-blur-md border border-zinc-800 px-3 py-1.5 rounded-full text-[10px] text-zinc-400 z-20">
            <Activity className="h-3 w-3 text-green-500 animate-pulse" />
            <span className="font-mono tracking-tighter uppercase">Live Semantic Stream</span>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-zinc-300">
            <Landmark className="h-4 w-4 text-indigo-400" />
            <span className="font-semibold uppercase text-2xs tracking-wider">Top Landmarks</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {businessData.geoAuthority.landmarks.map((landmark) => (
              <Badge key={landmark} variant="secondary" className="bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 border-zinc-700/50 transition-colors">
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
              <span key={n} className="text-xs px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20 hover:bg-blue-500/20 transition-colors cursor-default">
                {n}
              </span>
            ))}
            {businessData.geoAuthority.semanticTerms.map((t) => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20 transition-colors cursor-default">
                {t}
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}