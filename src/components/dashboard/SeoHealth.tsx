import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { businessData } from '@/lib/mock-data';
import { TrendingUp } from 'lucide-react';
export function SeoHealth() {
  const data = businessData.seo.competitors;
  return (
    <Card className="h-full bg-zinc-900 border-zinc-800 text-zinc-50 overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium">SEO Health Score</CardTitle>
          <TrendingUp className="h-5 w-5 text-green-500" />
        </div>
        <CardDescription className="text-zinc-400">Visibility vs Top Competitors</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex items-end justify-center mb-6">
          <span className="text-6xl font-bold text-blue-500">{businessData.seo.healthScore}</span>
          <span className="text-zinc-500 ml-2 mb-2">/ 100</span>
        </div>
        <div className="h-[200px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: -20, right: 20 }}>
              <XAxis type="number" hide domain={[0, 100]} />
              <YAxis 
                dataKey="name" 
                type="category" 
                stroke="#71717a" 
                fontSize={12} 
                width={80} 
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', color: '#fafafa' }}
              />
              <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={20}>
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.name.includes('(You)') ? '#3b82f6' : '#27272a'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-center text-zinc-500 mt-4 italic">
          Based on local semantic relevance and keyword density.
        </p>
      </CardContent>
    </Card>
  );
}