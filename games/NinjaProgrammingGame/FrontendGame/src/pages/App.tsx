import { useEffect, useRef } from "react";
import { Button } from "@gameplatform/ui";
import { GameApp } from "@engine/runtime/GameApp";

export function App() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const app = new GameApp({ parent: containerRef.current });
    return () => {
      void app; // placeholder for cleanup when adding destroy
    };
  }, []);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Ninja Programming Game</h1>
      <div className="flex gap-2">
        <Button>Start</Button>
        <Button variant="secondary">Settings</Button>
      </div>
      <div ref={containerRef} className="border rounded-md h-[600px]" />
    </div>
  );
}



