import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Sparkles, Terminal, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
interface GeneratePlanModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const steps = [
  "Analyzing local SEO landscape...",
  "Indexing neighborhood semantic landmarks...",
  "Scanning competitor ad spending...",
  "Synthesizing 3-month content roadmap...",
  "Generating social media asset templates...",
  "Calibrating GEO authority targets...",
  "Finalizing AI Command strategy..."
];
export function GeneratePlanModal({ isOpen, onClose }: GeneratePlanModalProps) {
  const [progress, setProgress] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  useEffect(() => {
    if (isOpen) {
      setProgress(0);
      setCurrentStepIndex(0);
      setIsFinished(false);
      setLogs([]);
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setIsFinished(true);
            return 100;
          }
          return prev + 1;
        });
      }, 50);
      return () => clearInterval(timer);
    }
  }, [isOpen]);
  useEffect(() => {
    const stepInterval = 100 / steps.length;
    const newIndex = Math.min(Math.floor(progress / stepInterval), steps.length - 1);
    if (newIndex !== currentStepIndex) {
      setCurrentStepIndex(newIndex);
      setLogs(prev => [...prev, `[PROCESS] ${steps[newIndex]}`].slice(-5));
    }
  }, [progress, currentStepIndex]);
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] bg-zinc-950 border-zinc-800 text-zinc-50">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-blue-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">AI Growth Engine</span>
          </div>
          <DialogTitle className="text-2xl font-bold">Generating Growth Plan</DialogTitle>
          <DialogDescription className="text-zinc-400">
            Our AI is processing millions of local data points to build your strategy.
          </DialogDescription>
        </DialogHeader>
        <div className="py-6 space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono text-zinc-500">
              <span>Optimization in progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2 bg-zinc-800 [&>div]:bg-blue-600" />
          </div>
          <div className="bg-black/50 rounded-lg p-4 font-mono text-[10px] space-y-1 border border-zinc-800 min-h-[100px]">
            <div className="flex items-center gap-2 text-zinc-500 mb-2">
              <Terminal className="h-3 w-3" />
              <span>LOGS::CORE_PROCESSOR</span>
            </div>
            {logs.map((log, i) => (
              <div key={i} className="text-blue-400/80 animate-in fade-in slide-in-from-left-2">
                {log}
              </div>
            ))}
          </div>
          {isFinished && (
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-3 animate-in zoom-in-95">
              <CheckCircle2 className="h-6 w-6 text-green-400" />
              <div>
                <p className="text-sm font-bold text-green-400">Strategy Optimized</p>
                <p className="text-xs text-green-400/70">Your new 3-month roadmap is ready for execution.</p>
              </div>
            </div>
          )}
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose} className="text-zinc-400">Cancel</Button>
          <Button 
            disabled={!isFinished} 
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-500 text-white"
          >
            Review Strategy
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}