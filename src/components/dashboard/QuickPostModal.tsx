import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ContentItem, simulateApi } from '@/lib/mock-data';
import { Loader2, Send, Globe, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';
interface QuickPostModalProps {
  item: ContentItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (id: string) => void;
}
export function QuickPostModal({ item, isOpen, onClose, onSuccess }: QuickPostModalProps) {
  const [isPublishing, setIsPublishing] = useState(false);
  if (!item) return null;
  const handlePublish = async () => {
    setIsPublishing(true);
    try {
      await simulateApi({ success: true }, 1500);
      toast.success('Successfully published to Google Business Profile!', {
        description: `Your post "${item.title}" is now live.`,
      });
      onSuccess(item.id);
      onClose();
    } catch (error) {
      toast.error('Failed to publish post. Please try again.');
    } finally {
      setIsPublishing(false);
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !isPublishing && !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] bg-zinc-950 border-zinc-800 text-zinc-50">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded bg-blue-500/10 border border-blue-500/20">
              <Globe className="h-4 w-4 text-blue-400" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Google Business Profile</span>
          </div>
          <DialogTitle className="text-xl font-bold">{item.title}</DialogTitle>
          <DialogDescription className="text-zinc-400">
            Review and publish this content directly to your local profile.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3">
            <p className="text-sm text-zinc-300 leading-relaxed italic">"{item.description}"</p>
            <div className="aspect-video rounded-lg bg-zinc-800 border border-zinc-700 flex flex-col items-center justify-center text-zinc-500 gap-2 overflow-hidden">
               <ImageIcon className="h-8 w-8 opacity-20" />
               <span className="text-xs font-medium">Automatic Media Selection</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-blue-500/5 text-blue-400 border-blue-500/20">{item.type}</Badge>
            <Badge variant="outline" className="bg-zinc-800 text-zinc-400 border-zinc-700">Scheduled: {item.date}</Badge>
          </div>
        </div>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="ghost" onClick={onClose} disabled={isPublishing} className="text-zinc-400 hover:text-zinc-100">
            Cancel
          </Button>
          <Button 
            onClick={handlePublish} 
            disabled={isPublishing}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/20"
          >
            {isPublishing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Publishing...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Publish to GBP
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}