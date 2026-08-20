"use client";
import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-screen bg-apex-soft flex items-center justify-center text-center px-6">
            <div className="max-w-md mx-auto">
                <div className="w-12 h-[2px] bg-apex-blue mx-auto mb-8" />
                <h2 className="text-xl font-semibold text-apex-charcoal mb-6">Something went wrong</h2>
                <p className="text-apex-charcoal/60 mb-10 leading-relaxed">
                    An unexpected error has occurred. Please try again.
                </p>
                <button
                    onClick={() => reset()}
                    className="btn-primary"
                >
                    Try Again
                </button>
            </div>
        </div>
    );
}
