
"use client"

import { useState, useEffect, useCallback } from "react";
import { MathKeyboard } from "./MathKeyboard";
import { generateNumber, getDifficultyRange, evaluateFactorization } from "@/lib/game-utils";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Trophy, Clock, CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GameBoardProps {
  difficulty: 'lengvas' | 'vidutinis' | 'sunkus';
  onFinish: (results: any[]) => void;
}

export function GameBoard({ difficulty, onFinish }: GameBoardProps) {
  const [currentNumber, setCurrentNumber] = useState(0);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [timeLeft, setTimeLeft] = useState(180);
  const [results, setResults] = useState<any[]>([]);
  const [usedNumbers, setUsedNumbers] = useState<Set<number>>(new Set());
  const [flash, setFlash] = useState<"success" | "error" | null>(null);

  const totalRounds = 10;
  const range = getDifficultyRange(difficulty);

  const getUniqueNumber = useCallback((exclude: Set<number>) => {
    let num = generateNumber(range.min, range.max);
    let attempts = 0;
    // Safety break after 100 attempts, though highly unlikely with 10 rounds
    while (exclude.has(num) && attempts < 100) {
      num = generateNumber(range.min, range.max);
      attempts++;
    }
    return num;
  }, [range.min, range.max]);

  useEffect(() => {
    const firstNum = generateNumber(range.min, range.max);
    setCurrentNumber(firstNum);
    setUsedNumbers(new Set([firstNum]));
  }, [range.max, range.min]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onFinish(results);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onFinish, results]);

  const nextRound = (currentResults: any[]) => {
    if (round >= totalRounds) {
      onFinish(currentResults);
      return;
    }

    const num = getUniqueNumber(usedNumbers);
    setUsedNumbers(prev => new Set(prev).add(num));
    setCurrentNumber(num);
    setInput("");
    setRound(prev => prev + 1);
  };

  const handleSubmit = () => {
    const validation = evaluateFactorization(input, currentNumber);
    
    const newResult = {
      number: currentNumber,
      input: input,
      isCorrect: validation.valid,
      error: validation.error
    };

    const updatedResults = [...results, newResult];
    setResults(updatedResults);

    if (validation.valid) {
      setScore(prev => prev + 10);
      setFlash("success");
    } else {
      setFlash("error");
    }

    setTimeout(() => {
      setFlash(null);
      if (round >= totalRounds) {
        onFinish(updatedResults);
      } else {
        nextRound(updatedResults);
      }
    }, 600);
  };

  return (
    <div className={`flex flex-col h-full transition-colors duration-300 ${flash === 'success' ? 'bg-accent/10' : flash === 'error' ? 'bg-destructive/10' : ''}`}>
      <div className="p-4 space-y-4">
        <div className="flex justify-between items-center">
          <Badge variant="outline" className="text-accent border-accent/30 font-mono">
            <Clock className="w-4 h-4 mr-1" /> {timeLeft}s
          </Badge>
          <div className="flex flex-col items-end">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Rezultatas</span>
            <span className="text-2xl font-bold text-accent font-mono">{score}</span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-semibold text-muted-foreground uppercase">
            <span>Užduotis {round}/{totalRounds}</span>
            <span>{Math.round((round/totalRounds)*100)}%</span>
          </div>
          <Progress value={(round / totalRounds) * 100} className="h-1.5" />
        </div>

        <Card className="p-10 flex flex-col items-center justify-center bg-card/40 border-primary/20 shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
          <span className="text-6xl font-black text-white relative z-10 tracking-tighter">
            {currentNumber}
          </span>
          <div className="mt-4 text-xs font-medium text-accent uppercase tracking-[0.2em] relative z-10">
            Išskaidyk dauginamaisiais
          </div>
        </Card>

        <div className="min-h-[60px] flex items-center justify-center text-3xl font-mono text-accent">
          {input || <span className="text-muted-foreground/30 animate-pulse text-xl">Įveskite atsakymą...</span>}
        </div>
      </div>

      <MathKeyboard 
        onInput={(v) => setInput(prev => prev + v)}
        onDelete={() => setInput(prev => prev.slice(0, -1))}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
