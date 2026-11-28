import React from "react";
import Cinematic3DStartupIntro from "./Cinematic3DStartupIntro";

interface AppStartupLoaderProps {
  onComplete: () => void;
  onOpenFootball?: () => void;
  onOpenWildlife?: () => void;
}

export default function AppStartupLoader({ onComplete, onOpenFootball, onOpenWildlife }: AppStartupLoaderProps) {
  return (
    <Cinematic3DStartupIntro
      onComplete={onComplete}
      onOpenFootball={onOpenFootball}
      onOpenWildlife={onOpenWildlife}
    />
  );
}
