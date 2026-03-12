"use client"

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, CheckCircle2, XCircle, RotateCcw, Home } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ReviewScreenProps {
  results: any[];
  onRestart: () => void;
  onHome: () => void;
}

export function ReviewScreen({ results, onRestart, onHome }: ReviewScreenProps) {
  const correctCount = results.filter(r => r.isCorrect).length;
  const score = correctCount * 10;

  return (
    <div className="flex flex-col h-full p-6 space-y-6">
      <div className="text-center space-y-2 mt-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/20 text-accent mb-4">
          <Trophy className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-black text-white">Žaidimas Baigtas!</h2>
        <p className="text-muted-foreground">Tavo galutinis rezultatas</p>
        <div className="text-5xl font-black text-accent font-mono">{score}</div>
      </div>

      <div className="flex-1 min-h-0">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Apžvalga</h3>
        <ScrollArea className="h-full pr-4 pb-4">
          <div className="space-y-3">
            {results.map((res, i) => (
              <Card key={i} className="p-4 bg-card/40 border-border/50 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xl font-bold">{res.number}</span>
                  <span className={`text-sm font-mono ${res.isCorrect ? 'text-accent' : 'text-destructive'}`}>
                    {res.input || "Nėra atsakymo"}
                  </span>
                  {!res.isCorrect && res.error && (
                    <span className="text-[10px] text-muted-foreground italic mt-1">{res.error}</span>
                  )}
                </div>
                {res.isCorrect ? (
                  <CheckCircle2 className="text-accent w-6 h-6" />
                ) : (
                  <XCircle className="text-destructive w-6 h-6" />
                )}
              </Card>
            ))}
            {results.length === 0 && (
              <div className="text-center py-10 text-muted-foreground italic">
                Nebuvo atlikta jokių užduočių.
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      <div className="grid grid-cols-2 gap-4 pb-4">
        <Button variant="outline" className="h-14 rounded-xl border-accent/30 text-accent" onClick={onHome}>
          <Home className="w-5 h-5 mr-2" /> Pradžia
        </Button>
        <Button variant="default" className="h-14 rounded-xl bg-primary" onClick={onRestart}>
          <RotateCcw className="w-5 h-5 mr-2" /> Kartoti
        </Button>
      </div>
    </div>
  );
}