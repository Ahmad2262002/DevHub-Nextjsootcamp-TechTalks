
"use client";

export default function AuthError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="text-center">
            <h2 className="text-red-500 font-bold mb-2">Authentication Error</h2>
            <p>{error.message}</p>
            <button onClick={() => reset()} className="mt-4 p-2 bg-gray-200 rounded">
                Try again
            </button>
        </div>
    );
}
