import Link from "next/link";
import { AudioLines, BookOpen, Sparkles, Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export function VoicePreviewPlaceholder() {
  return (
    <div className="flex flex-1 h-full flex-col items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-3">
        {/* We use a flex row to keep them lined up and negative margin to force the overlap */}
        <div className="flex items-center justify-center">
          
          {/* Left Icon: Forced Light Gray */}
          <div 
            style={{ backgroundColor: '#f3f4f6' }} 
            className="flex items-center justify-center rounded-full p-3 shadow-sm border border-gray-200"
          >
            <Volume2 size={20} color="#9ca3af" />
          </div>

          {/* Center Icon: FORCED BLACK BACKGROUND and FORCED WHITE ICON */}
          {/* -mx-4 pulls the side icons INWARD */}
          <div 
            style={{ backgroundColor: '#000000', zIndex: 20 }} 
            className="-mx-4 flex items-center justify-center rounded-full p-4 shadow-xl border-4 border-white"
          >
            <Sparkles size={24} color="#ffffff" fill="#ffffff" />
          </div>

          {/* Right Icon: Forced Light Gray */}
          <div 
            style={{ backgroundColor: '#f3f4f6' }} 
            className="flex items-center justify-center rounded-full p-3 shadow-sm border border-gray-200"
          >
            <AudioLines size={20} color="#9ca3af" />
          </div>

        </div>

        <p className="text-lg font-semibold tracking-tight text-foreground">
          Preview will appear here
        </p>
        <p className="max-w-64 text-center text-sm text-muted-foreground">
          Once you generate, your audio result will appear here. Sit back and relax.
        </p>

      </div>

      <Button variant="outline" size="sm" asChild>
        <Link href="mailto:business@echolabs.com">
          <BookOpen />
          Don&apos;t know how?
        </Link>
      </Button>

    </div>
  );
}