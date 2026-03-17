import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, SkipBack, SkipForward, Volume2, Video, Images, Music } from 'lucide-react';
import { businessData } from '@/lib/mock-data';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
interface MediaCenterProps {
  variant: 'audio' | 'full';
}
export function MediaCenter({ variant }: MediaCenterProps) {
  if (variant === 'audio') {
    return (
      <Card className="h-full bg-zinc-900 border-zinc-800 text-zinc-50 overflow-hidden">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-medium">Audio Spotlight</CardTitle>
            <Music className="h-5 w-5 text-purple-500" />
          </div>
          <CardDescription className="text-zinc-400">NotebookLM AI Podcast</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-4">
          <div className="relative group rounded-xl overflow-hidden aspect-square bg-zinc-800">
            <img 
              src="https://images.unsplash.com/photo-1478737270239-2fccd27ee8fb?auto=format&fit=crop&q=80&w=400" 
              alt="Podcast Cover" 
              className="object-cover w-full h-full opacity-60 group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-16 w-16 rounded-full bg-blue-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer">
                <Play className="h-8 w-8 text-white fill-current ml-1" />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="text-center">
              <h4 className="font-bold text-sm">The Local Plumbing Advantage</h4>
              <p className="text-xs text-zinc-500">Episode 04 • 12:45</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-zinc-500 font-mono">0:00</span>
              <Slider defaultValue={[0]} max={100} step={1} className="flex-1" />
              <span className="text-[10px] text-zinc-500 font-mono">12:45</span>
            </div>
            <div className="flex items-center justify-center gap-6">
              <SkipBack className="h-5 w-5 text-zinc-400 cursor-pointer hover:text-white" />
              <div className="h-10 w-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer">
                <Play className="h-5 w-5 fill-current" />
              </div>
              <SkipForward className="h-5 w-5 text-zinc-400 cursor-pointer hover:text-white" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 bg-zinc-900 border-zinc-800 text-zinc-50 overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle>Brand Promo Video</CardTitle>
              <CardDescription className="text-zinc-400">High-conversion commercial asset</CardDescription>
            </div>
            <Video className="h-5 w-5 text-blue-500" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-800 group cursor-pointer border border-zinc-700">
            <img
              src={businessData.media.promoVideo || "https://images.unsplash.com/photo-1618005182386-a1a8bd68d6e7?auto=format&fit=crop&q=80&w=800"}
              alt="Promo Video"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
              <div className="h-20 w-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                <Play className="h-10 w-10 text-white fill-current ml-1" />
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-2">
              <Badge variant="secondary">HD 1080p</Badge>
              <Badge variant="secondary">16:9</Badge>
            </div>
            <Button variant="outline" size="sm" className="border-zinc-700 hover:bg-zinc-800">
              Download Asset
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50 overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle>Social Assets</CardTitle>
              <CardDescription className="text-zinc-400">Latest media batch</CardDescription>
            </div>
            <Images className="h-5 w-5 text-green-500" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {(businessData.media.assets || []).map((url, i) => (
              <div key={i} className="aspect-square rounded-lg overflow-hidden border border-zinc-700 bg-zinc-800 group cursor-pointer">
                <img src={url} alt={`Asset ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
            <div className="aspect-square rounded-lg border-2 border-dashed border-zinc-700 flex flex-col items-center justify-center text-zinc-500 hover:text-zinc-300 hover:border-zinc-500 transition-colors cursor-pointer">
              <span className="text-2xl">+</span>
              <span className="text-[10px] uppercase font-bold">More</span>
            </div>
          </div>
          <Button className="w-full mt-6 bg-zinc-800 hover:bg-zinc-700 border-zinc-700">
            Open Storyboards
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}