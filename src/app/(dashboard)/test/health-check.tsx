"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";

export function Healthcheck() {
    const trpc = useTRPC();
    const { data }  = useSuspenseQuery(trpc.health.queryOptions());

    return (
        <div>
            <div className="rounded-lg border p-6 text-center">
                <p className="text-muted-foreground text-sm">trpc Status</p>
                <p className="mt-2 text-lg font-semibold">{data.status}</p>
            </div>
        </div>
    );
};