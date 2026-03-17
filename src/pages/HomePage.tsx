import React from 'react';
import { motion, Variants } from 'framer-motion';
import { BrandHero } from '@/components/dashboard/BrandHero';
import { SeoHealth } from '@/components/dashboard/SeoHealth';
import { GeoAuthority } from '@/components/dashboard/GeoAuthority';
import { ContentHub } from '@/components/dashboard/ContentHub';
import { MediaCenter } from '@/components/dashboard/MediaCenter';
import { Storyboards } from '@/components/dashboard/Storyboards';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Badge } from '@/components/ui/badge';
import { businessData } from '@/lib/mock-data';
import { format } from 'date-fns';
import { Sparkles } from 'lucide-react';
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};
const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  },
};
export function HomePage() {
  const lastUpdated = format(new Date(), 'MMM dd, HH:mm');
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      <div className="fixed top-4 right-4 md:right-8 z-50 flex items-center gap-2 sm:gap-4 pointer-events-none">
        <Badge variant="outline" className="border-zinc-800 bg-zinc-900/80 backdrop-blur-md text-zinc-400 py-1 hidden sm:flex pointer-events-auto">
          Last Updated: {lastUpdated}
        </Badge>
        <div className="pointer-events-auto">
          <ThemeToggle className="relative top-0 right-0" />
        </div>
      </div>
      {/* Command Insights Marquee */}
      <div className="bg-blue-600/10 border-b border-blue-500/20 py-2 overflow-hidden whitespace-nowrap sticky top-0 z-40 backdrop-blur-md">
        <div className="flex animate-marquee gap-12 items-center w-max">
          {Array.from({ length: 4 }).map((_, i) => (
            <React.Fragment key={i}>
              {businessData.insights.map((insight) => (
                <div key={`${i}-${insight.id}`} className="flex items-center gap-2 px-4 border-r border-blue-500/10 last:border-0">
                  <Sparkles className="h-3 w-3 text-blue-400" />
                  <span className="text-[10px] md:text-xs font-medium text-blue-300 uppercase tracking-wider">
                    {insight.text}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">{insight.timestamp}</span>
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-12 lg:py-16 space-y-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-12"
          >
            {/* Full Width Hero */}
            <motion.section variants={itemVariants}>
              <BrandHero />
            </motion.section>
            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div variants={itemVariants} className="lg:col-span-1">
                <SeoHealth />
              </motion.div>
              <motion.div variants={itemVariants} className="lg:col-span-1">
                <GeoAuthority />
              </motion.div>
              <motion.div variants={itemVariants} className="lg:col-span-1">
                <MediaCenter variant="audio" />
              </motion.div>
            </div>
            {/* Roadmap Section */}
            <motion.section variants={itemVariants}>
              <ContentHub />
            </motion.section>
            {/* Storyboards Section */}
            <motion.section variants={itemVariants}>
              <Storyboards />
            </motion.section>
            {/* Media/Video Section */}
            <motion.section variants={itemVariants}>
              <MediaCenter variant="full" />
            </motion.section>
            <motion.footer variants={itemVariants} className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-zinc-500 text-sm">© 2024 Local Growth Command • Powered by Semantic AI</p>
              <div className="flex gap-6 text-zinc-500 text-xs font-medium uppercase tracking-widest">
                <a href="#" className="hover:text-blue-400 transition-colors">Documentation</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Support</a>
                <a href="#" className="hover:text-blue-400 transition-colors">API Keys</a>
              </div>
            </motion.footer>
          </motion.div>
        </div>
      </div>
    </div>
  );
}