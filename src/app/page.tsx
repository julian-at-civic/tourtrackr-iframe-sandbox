"use client";

import { api } from "@/trpc/client";

export default function Home() {
  const { data: token, isLoading, error } = api.getJwt.useQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-500">
          Error loading token: {error.message}
        </div>
      </div>
    );
  }

  const iframeUrl = token
    ? `https://tourtrackr.com/api/v4/authenticate/?_token=${encodeURIComponent(
        token
      )}`
    : "https://tourtrackr.com/api/v4/authenticate/";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-4">TourTrack iFrame Demo</h1>
      <iframe
        src={iframeUrl}
        className="border-2 border-gray-300 rounded-lg shadow-lg"
        style={{
          width: "80vw",
          height: "80vh",
        }}
        title="TourTrack Demo"
      />
    </div>
  );
}
