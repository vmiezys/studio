"use client"

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, Zap, Target, Brain } from "lucide-react";

interface DifficultyPickerProps {
  onSelect: (level: 'lengvas' | 'vidutinis' | 'sunkus') => void;
}

export function DifficultyPicker({ onSelect }: DifficultyPickerProps) {
  const levels = [
    { id: 'lengvas', name: 'Lengvas', range: '4 - 50', icon: Zap, color: 'text-green-400' },
    { id: 'vidutinis', name: 'Vidutinis', range: '50 - 200', icon: Target, color: 'text-accent' },
    { id: 'sunkus', name: 'Sunkus', range: '200 - 1000', icon: Brain, color: 'text-red-400' },
  ];

  return (
    <div className="p-6 flex flex-col justify-center h-full space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-black text-white">Pasirink Lygį</h2>
        <p className="text-muted-foreground">Kuo sunkesnis lygis, tuo daugiau taškų!</p>
      </div>

      <div className="space-y-4">
        {levels.map((level) => (
          <Card 
            key={level.id}
            className="p-5 flex items-center justify-between cursor-pointer hover:bg-card/60 transition-all border-border/50 bg-card/40 group active:scale-95"
            onClick={() => onSelect(level.id as any)}
          >
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-2xl bg-background/50 ${level.color}`}>
                <level.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">{level.name}</h3>
                <p className="text-xs text-muted-foreground">Intervalas: {level.range}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
          </Card>
        ))}
      </div>
    </div>
  );
}