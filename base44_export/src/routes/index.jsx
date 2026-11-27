import { createFileRoute } from "@tanstack/react-router";
import GameView from "@/components/game/GameView";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Purrfect Heist: Midnight Bites of Taiwan" },
      { name: "description", content: "A storybook stealth game: sneak a cat through the night market for its midnight snacks." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return <GameView />;
}