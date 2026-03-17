import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { businessData } from '@/lib/mock-data';
import { Clapperboard, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function Storyboards() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true
  });
  const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Clapperboard className="h-6 w-6 text-orange-500" />
            Promo Storyboards
          </h2>
          <p className="text-zinc-400">Visual scene breakdown for upcoming campaigns</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={scrollPrev}
            className="rounded-full border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 text-zinc-400"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={scrollNext}
            className="rounded-full border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 text-zinc-400"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {businessData.media.storyboards.map((sb) => (
            <div key={sb.id} className="flex-[0_0_80%] sm:flex-[0_0_45%] lg:flex-[0_0_30%] min-w-0">
              <Card className="bg-zinc-900 border-zinc-800 overflow-hidden group cursor-pointer hover:border-orange-500/50 transition-all duration-300">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={sb.image} 
                    alt={sb.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <Badge className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-white/10">
                    {sb.timestamp}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-zinc-100 group-hover:text-orange-400 transition-colors">{sb.title}</h3>
                      <p className="text-xs text-zinc-500">Scene 0{sb.id.replace('sb', '')}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white hover:bg-zinc-800">
                      <Clapperboard className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}