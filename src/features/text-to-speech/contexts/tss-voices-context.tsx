"use client";

import { createContext, useContext } from "react";
import type { inferRouterOutputs } from "@trpc/server";

import type { AppRouter } from "@/trpc/routers/_app";

type TTSVoiceItem = 
    inferRouterOutputs<AppRouter>["voices"]["getAll"]["custom"][number];

interface TTSVoiceContextValue {
    customVoices: TTSVoiceItem[];
    systemVoices: TTSVoiceItem[];
    allVoices: TTSVoiceItem[];
};

const TTSVoicesContext = createContext<TTSVoiceContextValue | null>(null);

export function TTSVoicesProvider({
    children,
    value,
}: {
    children: React.ReactNode;
    value: TTSVoiceContextValue;
}) {
    return (
        <TTSVoicesContext.Provider value={value}>
            {children}
        </TTSVoicesContext.Provider>
    );
};

export function useTTSVoices() {
    const context = useContext(TTSVoicesContext);

    if (!context) {
        throw new Error("useTTSVoices must be used within a TTSVoicesProvider");
    }

    return context;
}