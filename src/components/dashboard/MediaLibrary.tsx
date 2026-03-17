import React, { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { businessData } from '@/lib/mock-data';
import { Search, Download, Link2, ZoomIn, FileVideo, ImageIcon, Image as BrandIcon } from 'lucide-react';
import { toast } from 'sonner';
interface MediaLibraryProps {
  isOpen: boolean;
  onClose: () => void;
}
export function MediaLibrary({ isOpen, onClose }: MediaLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success("Asset URL copied to clipboard");
  };
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="sm:max-w-xl bg-zinc-950 border-zinc-800 text-zinc-50 p-0 overflow-y-auto">
        <div className="p-6 border-b border-zinc-800 sticky top-0 bg-zinc-950/80 backdrop-blur-xl z-10">
          <SheetHeader className="mb-6">
            <SheetTitle className="text-2xl font-bold">Brand Media Library</SheetTitle>
            <SheetDescription className="text-zinc-400">
              Manage and deploy your high-resolution assets across all platforms.
            </SheetDescription>
          </SheetHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <Input 
              placeholder="Search assets..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-zinc-900 border-zinc-800 text-zinc-100"
            />
          </div>
        </div>
        <Tabs defaultValue="photos" className="w-full">
          <TabsList className="w-full justify-start rounded-none border-b border-zinc-800 bg-transparent px-6 h-12">
            <TabsTrigger value="photos" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none h-12">
              <ImageIcon className="h-4 w-4 mr-2" /> Photos
            </TabsTrigger>
            <TabsTrigger value="videos" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none h-12">
              <FileVideo className="h-4 w-4 mr-2" /> Videos
            </TabsTrigger>
            <TabsTrigger value="branding" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none h-12">
              <BrandIcon className="h-4 w-4 mr-2" /> Branding
            </TabsTrigger>
          </TabsList>
          <div className="p-6">
            <TabsContent value="photos" className="mt-0">
              <div className="grid grid-cols-2 gap-4">
                {businessData.media.assets.map((url, i) => (
                  <div key={i} className="group relative aspect-square rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900">
                    <img src={url} alt={`Asset ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 gap-2">
                      <div className="flex gap-2">
                        <Button size="icon" variant="secondary" className="h-8 w-8 bg-zinc-100" onClick={() => handleCopy(url)}>
                          <Link2 className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="secondary" className="h-8 w-8 bg-zinc-100">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="secondary" className="h-8 w-8 bg-zinc-100">
                          <ZoomIn className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="videos" className="mt-0">
              <div className="aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 group relative">
                <img src={businessData.media.promoVideo} className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center">
                    <FileVideo className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <p className="mt-2 text-sm font-bold text-center text-zinc-400 uppercase tracking-tighter">Main_Commercial_1080p.mp4</p>
            </TabsContent>
            <TabsContent value="branding" className="mt-0">
               <div className="flex flex-col items-center justify-center py-20 text-zinc-500 border-2 border-dashed border-zinc-800 rounded-xl">
                 <BrandIcon className="h-12 w-12 mb-4 opacity-20" />
                 <p className="text-sm">SVG Vector assets loading...</p>
               </div>
            </TabsContent>
          </div>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}