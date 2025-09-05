"use client";

import { api } from "@/trpc/client";

export default function TestTRPC() {
  const { data, isLoading, error } = api.getJwt.useQuery();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-4">tRPC Test</h1>
      <div className="p-4 border rounded">
        <p>Response from getJwt endpoint:</p>
        <code className="text-lg font-mono">{data}</code>
      </div>
    </div>
  );
}
