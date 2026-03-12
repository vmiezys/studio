"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, UserPlus, Play } from "lucide-react";

interface RoomJoinProps {
  onJoin: (code: string) => void;
  onCreate: () => void;
}

export function RoomJoin({ onJoin, onCreate }: RoomJoinProps) {
  const [code, setCode] = useState("");

  return (
    <div className="p-6 flex flex-col justify-center h-full space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-block p-4 rounded-3xl bg-primary/10 mb-2">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white text-3xl font-black italic">
            PŠ
          </div>
        </div>
        <h1 className="text-4xl font-black text-white tracking-tighter">PAŽINK SKAIČIUS</h1>
        <p className="text-muted-foreground font-medium">Iššūkis tavo protui</p>
      </div>

      <Card className="bg-card/40 border-border/50 shadow-2xl rounded-[2rem]">
        <CardContent className="pt-8 space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <Input
                placeholder="4 skaitmenų kodas"
                className="h-16 text-center text-2xl font-black tracking-[0.5em] rounded-2xl bg-background/50 border-primary/20 focus:border-accent transition-all"
                value={code}
                maxLength={4}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
              />
            </div>
            <Button 
              className="w-full h-16 text-lg font-bold rounded-2xl bg-accent text-background hover:bg-accent/90"
              onClick={() => onJoin(code)}
              disabled={code.length !== 4}
            >
              <UserPlus className="w-5 h-5 mr-2" /> Prisijungti prie Kambario
            </Button>
          </div>

          <div className="relative flex items-center">
            <div className="flex-grow border-t border-border/50"></div>
            <span className="flex-shrink mx-4 text-xs font-semibold text-muted-foreground uppercase tracking-widest">arba</span>
            <div className="flex-grow border-t border-border/50"></div>
          </div>

          <Button 
            variant="outline" 
            className="w-full h-16 text-lg font-bold rounded-2xl border-primary/30 text-primary hover:bg-primary/5"
            onClick={onCreate}
          >
            <Play className="w-5 h-5 mr-2" /> Sukurti Naują Sesiją
          </Button>
        </CardContent>
      </Card>

      <div className="flex items-center justify-center space-x-2 text-muted-foreground text-sm">
        <Users className="w-4 h-4" />
        <span>Šiuo metu žaidžia 12 studentų</span>
      </div>
    </div>
  );
}