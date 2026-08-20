"use client";
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-apex-soft flex items-center justify-center text-center px-6">
            <div className="max-w-md mx-auto">
                <div className="w-12 h-[2px] bg-apex-blue mx-auto mb-8" />
                <h1 className="text-7xl font-bold text-apex-deep mb-4">404</h1>
                <h2 className="text-xl font-semibold text-apex-charcoal mb-6">Page Not Found</h2>
                <p className="text-apex-charcoal/60 mb-10 leading-relaxed">
                    The page you are looking for does not exist or may have been moved.
                </p>
                <Link
                    href="/"
                    className="btn-primary"
                >
                    Return to Home
                </Link>
            </div>
        </div>
    );
}
