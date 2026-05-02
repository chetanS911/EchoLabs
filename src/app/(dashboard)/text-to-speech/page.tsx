import { TextToSpeechView } from "@/features/text-to-speech/views/text-to-speech-view";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Text to Speech" };

export default function TextToSpeechPage(){
    return (
        <div className="flex h-full min-h-0 flex-1  flex-col">
            <TextToSpeechView />
        </div>
    );
}