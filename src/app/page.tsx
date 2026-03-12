"use client"

import { useState } from "react";
import { RoomJoin } from "@/components/game/RoomJoin";
import { DifficultyPicker } from "@/components/game/DifficultyPicker";
import { GameBoard } from "@/components/game/GameBoard";
import { ReviewScreen } from "@/components/game/ReviewScreen";

type Screen = "home" | "difficulty" | "playing" | "review";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("home");
  const [difficulty, setDifficulty] = useState<'lengvas' | 'vidutinis' | 'sunkus'>("lengvas");
  const [sessionResults, setSessionResults] = useState<any[]>([]);

  const handleStartGame = (level: 'lengvas' | 'vidutinis' | 'sunkus') => {
    setDifficulty(level);
    setScreen("playing");
  };

  const handleFinish = (results: any[]) => {
    setSessionResults(results);
    setScreen("review");
  };

  const reset = () => {
    setScreen("home");
    setSessionResults([]);
  };

  return (
    <div className="flex-1 flex flex-col">
      {screen === "home" && (
        <RoomJoin 
          onJoin={(code) => setScreen("difficulty")} 
          onCreate={() => setScreen("difficulty")} 
        />
      )}

      {screen === "difficulty" && (
        <DifficultyPicker onSelect={handleStartGame} />
      )}

      {screen === "playing" && (
        <GameBoard 
          difficulty={difficulty} 
          onFinish={handleFinish} 
        />
      )}

      {screen === "review" && (
        <ReviewScreen 
          results={sessionResults} 
          onRestart={() => setScreen("playing")} 
          onHome={reset} 
        />
      )}
    </div>
  );
}