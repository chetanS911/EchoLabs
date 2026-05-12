import { HydrateClient, prefetch, trpc } from "@/trpc/server";
import { Healthcheck } from "./health-check";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

export default function TestPage() {
    prefetch(trpc.health.queryOptions())

    return (
        <HydrateClient>
            <div className="flex flex-col items-center justify-center gap-4 p-8">
                <h1 className="text-2xl font-bold">trpc Page</h1>
                <ErrorBoundary fallback={<div>Something went wrong</div>}>
                    <Suspense fallback={<div>Loading...</div>}>
                        <Healthcheck/>
                    </Suspense>
                </ErrorBoundary>
            </div>
        </HydrateClient>
    );
};