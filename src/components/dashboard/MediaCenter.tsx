import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, SkipBack, SkipForward, Video, Images, Music, Maximize2, RefreshCw } from 'lucide-react';
import { businessData } from '@/lib/mock-data';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { MediaLibrary } from './MediaLibrary';
interface MediaCenterProps {
  variant: 'audio' | 'full';
}
export function MediaCenter({ variant }: MediaCenterProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    if (variant === 'audio') {
      const audio = new Audio(businessData.media.podcastUrl);
      audioRef.current = audio;
      const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
      const handleLoadedMetadata = () => setDuration(audio.duration);
      const handleEnded = () => setIsPlaying(false);
      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('loadedmetadata', handleLoadedMetadata);
      audio.addEventListener('ended', handleEnded);
      return () => {
        audio.pause();
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audio.removeEventListener('ended', handleEnded);
        audio.src = "";
        audio.load();
        audioRef.current = null;
      };
    }
  }, [variant]);
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => console.error("Audio play blocked", err));
    }
    setIsPlaying(!isPlaying);
  };
  const handleSliderChange = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };
  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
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
          <div className="relative group rounded-xl overflow-hidden aspect-square bg-zinc-800 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1478737270239-2fccd27ee8fb?auto=format&fit=crop&q=80&w=400"
              alt="Podcast Cover"
              className="object-cover w-full h-full opacity-60 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                onClick={togglePlay}
                className="h-16 w-16 rounded-full bg-blue-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer hover:bg-blue-500"
              >
                {isPlaying ? <Pause className="h-8 w-8 text-white fill-current" /> : <Play className="h-8 w-8 text-white fill-current ml-1" />}
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="text-center">
              <h4 className="font-bold text-sm">The Local Plumbing Advantage</h4>
              <p className="text-xs text-zinc-500">Episode 04 • {formatTime(duration)}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-zinc-500 font-mono w-8">{formatTime(currentTime)}</span>
              <Slider
                value={[currentTime]}
                max={duration || 100}
                step={0.1}
                onValueChange={handleSliderChange}
                className="flex-1"
              />
              <span className="text-[10px] text-zinc-500 font-mono w-8">{formatTime(duration)}</span>
            </div>
            <div className="flex items-center justify-center gap-6">
              <SkipBack className="h-5 w-5 text-zinc-400 cursor-pointer hover:text-white" onClick={() => { if(audioRef.current) audioRef.current.currentTime -= 10; }} />
              <div
                onClick={togglePlay}
                className="h-10 w-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer hover:bg-zinc-800"
              >
                {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current ml-0.5" />}
              </div>
              <SkipForward className="h-5 w-5 text-zinc-400 cursor-pointer hover:text-white" onClick={() => { if(audioRef.current) audioRef.current.currentTime += 10; }} />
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
          <Dialog>
            <DialogTrigger asChild>
              <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-800 group cursor-pointer border border-zinc-700">
                <img
                  src={businessData.media.promoVideo}
                  alt="Promo Video Thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="h-20 w-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-10 w-10 text-white fill-current ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 p-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="h-4 w-4" />
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-4xl p-0 bg-black border-zinc-800 overflow-hidden">
              <video
                src="https://joy1.videvo.net/videvo_files/video/free/2019-11/large_watermarked/190301_08_Plumbing_03_preview.mp4"
                controls
                autoPlay
                className="w-full h-full aspect-video"
              />
            </DialogContent>
          </Dialog>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-2">
              <Badge variant="secondary" className="bg-zinc-800 text-zinc-400">HD 1080p</Badge>
              <Badge variant="secondary" className="bg-zinc-800 text-zinc-400">16:9</Badge>
            </div>
            <Button variant="outline" size="sm" className="border-zinc-700 hover:bg-zinc-800 text-zinc-300">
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
          <div className="grid grid-cols-2 gap-3 relative">
            {(businessData.media.assets || []).slice(0, 3).map((url, i) => (
              <div key={i} className="aspect-square rounded-lg overflow-hidden border border-zinc-700 bg-zinc-800 group cursor-pointer">
                <img src={url} alt={`Asset ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
            <div className="aspect-square rounded-lg border-2 border-dashed border-zinc-700 flex flex-col items-center justify-center text-zinc-500 hover:text-zinc-300 hover:border-zinc-500 transition-colors cursor-pointer group">
              <span className="text-2xl group-hover:scale-125 transition-transform">+</span>
              <span className="text-[10px] uppercase font-bold">More</span>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-blue-500 text-[8px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 shadow-lg shadow-blue-500/20">
              <RefreshCw className="h-2 w-2 animate-spin" />
              SYNCING
            </div>
          </div>
          <Button
            onClick={() => setIsLibraryOpen(true)}
            className="w-full mt-6 bg-zinc-800 hover:bg-zinc-700 border-zinc-700 text-zinc-300"
          >
            Open Media Library
          </Button>
        </CardContent>
      </Card>
      <MediaLibrary
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
      />
    </div>
  );
}