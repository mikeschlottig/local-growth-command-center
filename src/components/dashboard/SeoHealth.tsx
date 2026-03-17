import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { businessData } from '@/lib/mock-data';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Minus, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function SeoHealth() {
  const [isHovered, setIsHovered] = useState(false);
  const data = businessData.seo.competitors;
  const score = businessData.seo.healthScore;
  const rotation = (score / 100) * 180 - 90;
  return (
    <Card className="h-full bg-zinc-900 border-zinc-800 text-zinc-50 overflow-hidden group">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium">SEO Health Score</CardTitle>
          <TrendingUp className="h-5 w-5 text-green-500" />
        </div>
        <CardDescription className="text-zinc-400">Visibility vs Top Competitors</CardDescription>
      </CardHeader>
      <CardContent className="pt-4 space-y-6">
        <div 
          className="relative flex items-center justify-center pt-6"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <svg className="w-48 h-24 overflow-visible" viewBox="0 0 100 50">
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke="#27272a"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <motion.path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke="url(#gauge-gradient)"
              strokeWidth="10"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: score / 100 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <motion.line
              x1="50" y1="50" x2="50" y2="15"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ rotate: -90 }}
              animate={{ rotate: rotation }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ originX: "50px", originY: "50px" }}
            />
          </svg>
          <div className="absolute bottom-0 text-center">
            <motion.span 
              className="text-4xl font-bold"
              animate={{ scale: isHovered ? 1.1 : 1 }}
            >
              {score}
            </motion.span>
            <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Growth Index</p>
          </div>
        </div>
        <div className="h-[140px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: -20, right: 10 }}>
              <XAxis type="number" hide domain={[0, 100]} />
              <YAxis
                dataKey="name"
                type="category"
                stroke="#71717a"
                fontSize={10}
                width={70}
              />
              <Tooltip
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', color: '#fafafa', fontSize: '12px' }}
              />
              <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={12}>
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
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full border-zinc-800 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 h-9">
              <List className="mr-2 h-4 w-4" /> View Keyword Details
            </Button>
          </SheetTrigger>
          <SheetContent className="bg-zinc-950 border-zinc-800 text-zinc-50 sm:max-w-md">
            <SheetHeader>
              <SheetTitle>Search Engine Visibility</SheetTitle>
              <SheetDescription className="text-zinc-400">
                Tracking organic performance for your core service areas.
              </SheetDescription>
            </SheetHeader>
            <div className="mt-8">
              <Table>
                <TableHeader>
                  <TableRow className="border-zinc-800">
                    <TableHead className="text-zinc-500">Keyword</TableHead>
                    <TableHead className="text-zinc-500">Rank</TableHead>
                    <TableHead className="text-zinc-500 text-right">Trend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {businessData.seo.keywords.map((kw) => (
                    <TableRow key={kw.term} className="border-zinc-800/50">
                      <TableCell className="font-medium text-xs">{kw.term}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${kw.rank <= 3 ? 'bg-green-500/10 text-green-400' : 'bg-zinc-800 text-zinc-400'}`}>
                          #{kw.rank}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        {kw.change > 0 ? (
                          <div className="flex items-center justify-end text-green-400 text-xs">
                            <ArrowUpRight className="h-3 w-3 mr-1" /> {kw.change}
                          </div>
                        ) : kw.change < 0 ? (
                          <div className="flex items-center justify-end text-red-400 text-xs">
                            <ArrowDownRight className="h-3 w-3 mr-1" /> {Math.abs(kw.change)}
                          </div>
                        ) : (
                          <div className="flex items-center justify-end text-zinc-500 text-xs">
                            <Minus className="h-3 w-3" />
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </SheetContent>
        </Sheet>
      </CardContent>
    </Card>
  );
}