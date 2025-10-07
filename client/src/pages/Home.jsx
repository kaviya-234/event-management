import React from "react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Banner */}
      <header className="bg-green-500 text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Hello World</h1>
        <p className="text-lg">Welcome to the Event Management System</p>
      </header>

      {/* Main content */}
      <main className="flex-grow p-8 text-center mt-16">
      <h2 className="text-2xl font-semibold mb-4">Discover and Book Events</h2>
        <p className="text-gray-600">
          Browse events, register, and manage your bookings easily.
        </p>
      </main>

    </div>
  );
}
