import React from 'react';
import { motion } from 'framer-motion';
import { BrandHero } from '@/components/dashboard/BrandHero';
import { SeoHealth } from '@/components/dashboard/SeoHealth';
import { GeoAuthority } from '@/components/dashboard/GeoAuthority';
import { ContentHub } from '@/components/dashboard/ContentHub';
import { MediaCenter } from '@/components/dashboard/MediaCenter';
import { ThemeToggle } from '@/components/ThemeToggle';
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};
export function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-blue-500/30">
      <ThemeToggle />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12 space-y-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-8"
          >
            {/* Full Width Hero */}
            <motion.section variants={itemVariants}>
              <BrandHero />
            </motion.section>
            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
            {/* Media/Video Section */}
            <motion.section variants={itemVariants}>
              <MediaCenter variant="full" />
            </motion.section>
          </motion.div>
        </div>
      </div>
    </div>
  );
}