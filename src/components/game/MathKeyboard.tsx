"use client"

import { Button } from "@/components/ui/button";
import { Delete, X, ArrowUpCircle } from "lucide-react";

interface MathKeyboardProps {
  onInput: (val: string) => void;
  onDelete: () => void;
  onSubmit: () => void;
}

export function MathKeyboard({ onInput, onDelete, onSubmit }: MathKeyboardProps) {
  const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0'];

  return (
    <div className="grid grid-cols-4 gap-2 p-4 bg-card/50 rounded-t-3xl border-t border-border mt-auto">
      <div className="col-span-3 grid grid-cols-3 gap-2">
        {keys.map((key) => (
          <Button
            key={key}
            variant="secondary"
            className="h-14 text-xl font-bold rounded-xl math-button-active"
            onClick={() => onInput(key)}
          >
            {key}
          </Button>
        ))}
        <Button
          variant="outline"
          className="h-14 text-xl font-bold rounded-xl math-button-active border-primary/30"
          onClick={() => onInput(' * ')}
        >
          <span className="text-2xl">×</span>
        </Button>
        <Button
          variant="outline"
          className="h-14 text-xl font-bold rounded-xl math-button-active border-primary/30"
          onClick={() => onInput('^')}
        >
          <span className="text-xl">^</span>
        </Button>
      </div>
      <div className="flex flex-col gap-2">
        <Button
          variant="destructive"
          className="flex-1 rounded-xl math-button-active"
          onClick={onDelete}
        >
          <Delete className="w-6 h-6" />
        </Button>
        <Button
          variant="default"
          className="flex-[2] bg-primary hover:bg-primary/90 rounded-xl math-button-active"
          onClick={onSubmit}
        >
          <ArrowUpCircle className="w-8 h-8" />
        </Button>
      </div>
    </div>
  );
}