import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { businessData, ContentItem } from '@/lib/mock-data';
import { Send, Clock, CheckCircle2, FileText, Play, Radio, Share2, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { QuickPostModal } from './QuickPostModal';
import { GeneratePlanModal } from './GeneratePlanModal';
import { motion } from 'framer-motion';
const IconMap = {
  Article: FileText,
  Video: Play,
  Podcast: Radio,
  Social: Share2,
};
export function ContentHub() {
  const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);
  const [publishedIds, setPublishedIds] = useState<Set<string>>(new Set());
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const handleSuccess = (id: string) => {
    setPublishedIds((prev) => new Set(prev).add(id));
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">3-Month Content Roadmap</h2>
          <p className="text-zinc-400">Automated content strategy and scheduling</p>
        </div>
        <Button 
          onClick={() => setIsGenerateModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white group relative overflow-hidden"
        >
          <Sparkles className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
          Generate New Plan
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
        </Button>
      </div>
      <Tabs defaultValue="month1" className="w-full">
        <TabsList className="bg-zinc-900 border border-zinc-800 p-1">
          <TabsTrigger value="month1" className="data-[state=active]:bg-zinc-800">Month 1</TabsTrigger>
          <TabsTrigger value="month2" className="data-[state=active]:bg-zinc-800">Month 2</TabsTrigger>
          <TabsTrigger value="month3" className="data-[state=active]:bg-zinc-800">Month 3</TabsTrigger>
        </TabsList>
        {(['month1', 'month2', 'month3'] as const).map((mKey) => (
          <TabsContent key={mKey} value={mKey} className="mt-6 focus-visible:outline-none">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessData.contentRoadmap[mKey].map((item) => {
                const Icon = IconMap[item.type];
                const isItemPublished = item.status === 'Published' || publishedIds.has(item.id);
                return (
                  <Card key={item.id} className="group bg-zinc-900 border-zinc-800 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="p-2 rounded-lg bg-zinc-800 text-zinc-400 group-hover:text-blue-400 transition-colors">
                          <Icon className="h-5 w-5" />
                        </div>
                        <Badge variant={isItemPublished ? 'default' : 'outline'} className={
                          isItemPublished ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                          item.status === 'Scheduled' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                          'bg-zinc-800 text-zinc-400'
                        }>
                          {isItemPublished ? <CheckCircle2 className="mr-1 h-3 w-3" /> : <Clock className="mr-1 h-3 w-3" />}
                          {isItemPublished ? 'Published' : item.status}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-bold text-zinc-100 group-hover:text-white">{item.title}</h3>
                        <p className="text-sm text-zinc-400 line-clamp-2">{item.description}</p>
                      </div>
                      <div className="pt-4 flex items-center justify-between">
                        <span className="text-2xs font-mono text-zinc-500 uppercase">{item.date}</span>
                        {!isItemPublished && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedItem(item)}
                            className="h-8 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 p-0 px-2"
                          >
                            Quick Post →
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
      <QuickPostModal
        item={selectedItem}
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        onSuccess={handleSuccess}
      />
      <GeneratePlanModal 
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
      />
    </div>
  );
}